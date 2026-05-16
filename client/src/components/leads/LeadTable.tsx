import React from 'react'
import { Lead } from '../../types/lead.types'
export default function LeadTable({ leads }: { leads: Lead[] }) {
  return (
    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Status</th>
          <th>Source</th>
          <th>Created</th>
        </tr>
      </thead>
      <tbody>
        {leads.map((l) => (
          <tr key={l.id}>
            <td>{l.name}</td>
            <td>{l.email}</td>
            <td>{l.status}</td>
            <td>{l.source}</td>
            <td>{new Date(l.createdAt).toLocaleString()}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
