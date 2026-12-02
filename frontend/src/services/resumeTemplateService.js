import api from './api';

const getMessage = (error, fallback) => error.response?.data?.message || fallback;

const resumeTemplateService = {
  async getPublished() {
    try {
      const response = await api.get('/resume-templates');
      return response.data;
    } catch (error) {
      throw getMessage(error, 'Failed to load CV templates.');
    }
  },
  async getAdminTemplates() {
    try {
      const response = await api.get('/resume-templates/admin/all');
      return response.data;
    } catch (error) {
      throw getMessage(error, 'Failed to load CV templates.');
    }
  },
  async create(payload) {
    try {
      const response = await api.post('/resume-templates/admin', payload);
      return response.data;
    } catch (error) {
      throw getMessage(error, 'Failed to save CV template.');
    }
  },
  async update(id, payload) {
    try {
      const response = await api.put(`/resume-templates/admin/${id}`, payload);
      return response.data;
    } catch (error) {
      throw getMessage(error, 'Failed to update CV template.');
    }
  },
  async remove(id) {
    try {
      const response = await api.delete(`/resume-templates/admin/${id}`);
      return response.data;
    } catch (error) {
      throw getMessage(error, 'Failed to delete CV template.');
    }
  }
};

export default resumeTemplateService;
