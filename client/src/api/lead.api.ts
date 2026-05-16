import axios from './axiosInstance'
export async function fetchLeads(params: Record<string, any>) {
  const res = await axios.get('/leads', { params })
  return res.data.data
}
export async function createLead(payload: { name: string; email: string; source: string; status?: string }) {
  const res = await axios.post('/leads', payload)
  return res.data.data
}
