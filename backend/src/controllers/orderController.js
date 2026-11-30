import crypto from 'crypto';
import { isSupabaseConfigured, isSupabaseAdminConfigured, supabaseAdmin } from '../config/supabase.js';

export const getPaymentMethods = (req, res) => {
  res.json({
    success: true,
    data: {
      easypaisa: process.env.PAYMENT_EASYPAISA_NUMBER || '03001234567',
      jazzcash: process.env.PAYMENT_JAZZCASH_NUMBER || '03019876543',
      bank: process.env.PAYMENT_BANK_ACCOUNT || 'PK36MEZN009988776655'
    }
  });
};

/**
 * @desc   Checkout and purchase ready-made project package
 * @route  POST /api/v1/orders/checkout
 * @access Protected (Buyer)
 */
export const checkout = async (req, res) => {
  try {
    const { projectId, paymentMethod, accountMobileOrCard, paymentProofPath, paymentProofName } = req.body;

    if (!projectId || !paymentMethod) {
      return res.status(400).json({
        success: false,
        message: 'Project ID and payment method are required.'
      });
    }

    if (!['easypaisa_simulated', 'jazzcash_simulated', 'bank_transfer'].includes(paymentMethod)) {
      return res.status(400).json({ success: false, message: 'Unsupported payment method.' });
    }

    if (!paymentProofPath || !paymentProofPath.startsWith(`${req.user.id}/`)) {
      return res.status(400).json({ success: false, message: 'Invalid payment proof file.' });
    }

    const orderNumber = `SB-ORD-${Math.floor(100000 + Math.random() * 900000)}`;
    const transactionReference = `TXN-${paymentMethod.substring(0, 4).toUpperCase()}-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;

    // Live Supabase Transaction
    if (isSupabaseConfigured) {
      // 1. Fetch project price and seller
      const { data: project, error: projErr } = await req.supabase
        .from('projects')
        .select('*')
        .eq('id', projectId)
        .eq('status', 'approved')
        .single();

      if (projErr || !project) {
        return res.status(404).json({ success: false, message: 'Project not found.' });
      }

      const totalAmount = Number(project.price_pkr);
      const platformCommission = Math.round(totalAmount * 0.15); // 15% Platform fee
      const sellerEarnings = totalAmount - platformCommission; // 85% to seller

      // 2. Insert Order record
      const { data: newOrder, error: orderErr } = await req.supabase
        .from('orders')
        .insert([{
          order_number: orderNumber,
          buyer_id: req.user.id,
          seller_id: project.seller_id,
          order_type: 'ready_made',
          project_id: project.id,
          total_amount_pkr: totalAmount,
          platform_commission_pkr: platformCommission,
          seller_net_earnings_pkr: sellerEarnings,
          payment_status: 'unpaid',
          fulfillment_status: 'in_progress'
        }])
        .select()
        .single();

      if (orderErr) {
        return res.status(400).json({ success: false, message: orderErr.message });
      }

      // 3. Insert Payment record
      const { error: paymentError } = await req.supabase
        .from('payments')
        .insert([{
          order_id: newOrder.id,
          payer_id: req.user.id,
          amount_pkr: totalAmount,
          payment_method: paymentMethod,
          transaction_reference: transactionReference,
          payer_account_number: accountMobileOrCard || null,
          payment_proof_path: paymentProofPath || null,
          payment_proof_name: paymentProofName || null,
          status: 'pending_review'
        }]);

      if (paymentError) {
        console.error('[Checkout Payment Record Error]:', paymentError);
        return res.status(500).json({ success: false, message: 'Order created but payment record could not be saved.' });
      }

      return res.status(201).json({
        success: true,
        message: 'Payment proof submitted. Waiting for administrator verification.',
        data: {
          order: newOrder,
          receipt: {
            orderNumber,
            transactionReference,
            totalAmountPKR: totalAmount,
            paymentMethod,
            paymentStatus: 'pending_review',
            timestamp: new Date().toISOString()
          }
        }
      });
    }

    return res.status(503).json({ success: false, message: 'Checkout is unavailable until Supabase is configured.' });
  } catch (err) {
    console.error('[Checkout Error]:', err);
    return res.status(500).json({ success: false, message: 'Server error processing checkout.' });
  }
};

/** List all payment proofs so the admin review history survives refreshes. */
export const getPaymentReviewQueue = async (req, res) => {
  try {
    const { data: payments, error } = await req.supabase
      .from('payments')
      .select('id, order_id, payer_id, amount_pkr, payment_method, transaction_reference, payment_proof_path, payment_proof_name, status, created_at')
      .order('created_at', { ascending: false });
    if (error) return res.status(400).json({ success: false, message: error.message });

    const orderIds = payments.map((payment) => payment.order_id);
    const { data: orders } = orderIds.length
      ? await req.supabase.from('orders').select('id, order_number, project_id, buyer_id').in('id', orderIds)
      : { data: [] };
    const projectIds = (orders || []).map((order) => order.project_id);
    const { data: projects } = projectIds.length
      ? await req.supabase.from('projects').select('id, title').in('id', projectIds)
      : { data: [] };
    const profileIds = (orders || []).map((order) => order.buyer_id);
    const { data: profiles } = profileIds.length
      ? await req.supabase.from('profiles').select('id, full_name').in('id', profileIds)
      : { data: [] };

    const orderById = Object.fromEntries((orders || []).map((order) => [order.id, order]));
    const projectById = Object.fromEntries((projects || []).map((project) => [project.id, project]));
    const profileById = Object.fromEntries((profiles || []).map((profile) => [profile.id, profile]));
    const data = await Promise.all(payments.map(async (payment) => {
      const order = orderById[payment.order_id];
      let proofUrl = null;
      if (payment.payment_proof_path && isSupabaseAdminConfigured) {
        const { data: signed } = await supabaseAdmin.storage
          .from('payment-proofs')
          .createSignedUrl(payment.payment_proof_path, 900);
        proofUrl = signed?.signedUrl || null;
      }
      return {
        ...payment,
        proofUrl,
        orderNumber: order?.order_number || payment.order_id,
        projectTitle: projectById[order?.project_id]?.title || 'Project',
        buyerName: profileById[order?.buyer_id]?.full_name || 'Buyer'
      };
    }));

    return res.json({ success: true, count: data.length, data });
  } catch (err) {
    console.error('[Payment Review Queue Error]:', err);
    return res.status(500).json({ success: false, message: 'Server error loading payment reviews.' });
  }
};

/** Approve or reject a payment proof. Approved orders unlock signed downloads. */
export const reviewPayment = async (req, res) => {
  try {
    const { paymentId } = req.params;
    const { decision } = req.body;
    if (!['approve', 'reject'].includes(decision)) {
      return res.status(400).json({ success: false, message: 'Decision must be approve or reject.' });
    }

    const { data: payment, error: paymentFetchError } = await req.supabase
      .from('payments').select('id, order_id, status').eq('id', paymentId).single();
    if (paymentFetchError || !payment) return res.status(404).json({ success: false, message: 'Payment proof not found.' });
    if (payment.status === 'successful') {
      return res.json({
        success: true,
        message: 'Payment is already approved. Downloads are unlocked.',
        data: { paymentId: payment.id, orderId: payment.order_id, payment_status: 'paid' }
      });
    }
    if (payment.status !== 'pending_review') return res.status(409).json({ success: false, message: 'This payment has already been reviewed.' });

    const approved = decision === 'approve';
    const { error: updatePaymentError } = await req.supabase
      .from('payments').update({ status: approved ? 'successful' : 'rejected' }).eq('id', paymentId);
    if (updatePaymentError) return res.status(400).json({ success: false, message: updatePaymentError.message });

    const { data: updatedOrder, error: updateOrderError } = await req.supabase
      .from('orders')
      .update({
        payment_status: approved ? 'paid' : 'unpaid',
        fulfillment_status: approved ? 'completed' : 'cancelled'
      })
      .eq('id', payment.order_id)
      .select('id, payment_status, fulfillment_status')
      .single();
    if (updateOrderError) return res.status(400).json({ success: false, message: updateOrderError.message });

    if (approved) {
      const { data: order } = await req.supabase.from('orders').select('project_id').eq('id', payment.order_id).single();
      const { error: salesError } = await req.supabase.rpc('increment_project_sales', { project_id_param: order.project_id });
      if (salesError) return res.status(500).json({ success: false, message: 'Payment approved but sales could not be updated.' });
    }

    return res.json({ success: true, message: approved ? 'Payment approved and downloads unlocked.' : 'Payment rejected.', data: updatedOrder });
  } catch (err) {
    console.error('[Payment Review Error]:', err);
    return res.status(500).json({ success: false, message: 'Server error reviewing payment.' });
  }
};

/**
 * @desc   Get current student's purchased project packages
 * @route  GET /api/v1/orders/my-purchases
 * @access Protected (Buyer)
 */
export const getMyPurchases = async (req, res) => {
  try {
    if (isSupabaseConfigured) {
    const { data, error } = await req.supabase
        .from('orders')
        .select(`
          *,
          project:project_id (
            id,
            title,
            slug,
            degree,
            semester,
            subject,
            price_pkr,
            screenshots,
            package_includes,
            installation_guide
          ),
          payment:payments(
            transaction_reference,
            payment_method,
            created_at
          )
        `)
        .eq('buyer_id', req.user.id)
        .eq('payment_status', 'paid')
        .order('created_at', { ascending: false });

      if (error) return res.status(400).json({ success: false, message: error.message });
      return res.status(200).json({ success: true, count: data.length, data });
    }

    return res.status(503).json({ success: false, message: 'Purchase history is unavailable until Supabase is configured.' });
  } catch (err) {
    console.error('[Get Purchases Error]:', err);
    return res.status(500).json({ success: false, message: 'Server error retrieving purchases.' });
  }
};

/**
 * @desc   Generate short-lived signed download URL (15-Minute Expiry)
 * @route  GET /api/v1/downloads/:projectId
 * @access Protected (Verified Buyer only)
 */
export const generateSecureDownloadUrl = async (req, res) => {
  try {
    const { projectId } = req.params;
    let paidOrder = null;

    // 1. STRICT AUTHORIZATION CHECK: Does the user own a paid order for this project?
    if (isSupabaseConfigured) {
      const { data: order, error } = await req.supabase
        .from('orders')
        .select('id, payment_status')
        .eq('buyer_id', req.user.id)
        .eq('project_id', projectId)
        .eq('payment_status', 'paid')
        .maybeSingle();

      if (error) {
        console.error('[Download Order Verification Error]:', error);
        return res.status(500).json({ success: false, message: 'Unable to verify your purchase.' });
      }
      if (!order) {
        return res.status(403).json({
          success: false,
          message: 'You must purchase this project before requesting its download.'
        });
      }
      paidOrder = order;
    }

    if (!isSupabaseConfigured || !isSupabaseAdminConfigured) {
      return res.status(503).json({
        success: false,
        message: 'Downloads require SUPABASE_SERVICE_ROLE_KEY on the backend to create private signed links.'
      });
    }

    // Read only the purchased project's metadata through the buyer's RLS client.
    // The private storage object is signed by the server so Storage RLS cannot
    // incorrectly report an existing object as "Object not found".
    const { data: projectFiles, error: filesError } = await req.supabase
      .from('project_files')
      .select('archive_storage_key, archive_file_name, presentation_storage_key, presentation_file_name')
      .eq('project_id', projectId)
      .maybeSingle();

    if (filesError) {
      console.error('[Download Project Files Error]:', filesError);
      return res.status(500).json({
        success: false,
        message: `Unable to load the purchased files: ${filesError.message || 'project_files query failed.'}`
      });
    }
    if (!projectFiles) {
      return res.status(404).json({ success: false, message: 'This project has no downloadable files yet.' });
    }

    const files = [
      projectFiles.archive_storage_key && {
        type: 'source_archive',
        name: projectFiles.archive_file_name || 'project-source.zip',
        storageKey: projectFiles.archive_storage_key
      },
      projectFiles.presentation_storage_key && {
        type: 'presentation',
        name: projectFiles.presentation_file_name || 'project-presentation.pptx',
        storageKey: projectFiles.presentation_storage_key
      }
    ].filter(Boolean);

    if (!files.length) {
      return res.status(404).json({
        success: false,
        message: 'This approved project has no ZIP or PPT storage file attached yet.'
      });
    }

    const signedFiles = [];
    for (const file of files) {
      const { data: signed, error: signedError } = await supabaseAdmin.storage
        .from('project-files')
        .createSignedUrl(file.storageKey, 900, { download: file.name });
      if (signedError) {
        console.error('[Download Signed URL Error]:', {
          fileName: file.name,
          storageKey: file.storageKey,
          message: signedError.message
        });
        return res.status(500).json({
          success: false,
          message: `The stored file ${file.name} is missing from the project-files bucket. Re-upload this ZIP/PPT in the project editor and save the project, then try again.`
        });
      }
      signedFiles.push({ type: file.type, fileName: file.name, signedUrl: signed.signedUrl, expiresInSeconds: 900 });
    }

    if (paidOrder) {
      const { error: logError } = await req.supabase.from('download_logs').insert({
        order_id: paidOrder.id,
        user_id: req.user.id,
        project_id: projectId,
        ip_address: req.ip
      });
      if (logError) console.warn('[Download Log Error]:', logError.message);
    }

    return res.status(200).json({
      success: true,
      data: {
        files: signedFiles,
        // Backward-compatible fields for the original archive-only UI.
        signedUrl: signedFiles[0]?.signedUrl || null,
        fileName: signedFiles[0]?.fileName || null,
        expiresInSeconds: 900
      }
    });
  } catch (err) {
    console.error('[Download URL Generation Error]:', err);
    return res.status(500).json({ success: false, message: 'Server error generating secure download URL.' });
  }
};
