import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { InboxArrowDownIcon } from "@heroicons/react/24/outline";

interface Invoice {
  id: number;
  graphic_representation_name: string;
  created_at: string;
  number: string;
  email: string;
  api_client_name: string;
  reference_code: string;
  status: number;
}

export default function ListFacture() {
  const [data, setData] = useState<Invoice[]>([]);
  const [refresh, setRefresh] = useState(false);
  const [loading, setLoading] = useState(true);
  const TOKEN = sessionStorage.getItem("token");
  const navigate = useNavigate();

  const deleteInvoice = async (reference_code: string) => {
    if (!window.confirm("¿Estás seguro de que deseas eliminar esta factura?")) return;
    if (!TOKEN) return alert("Token no encontrado");

    try {
      const response = await axios.delete(`/v1/bills/destroy/reference/${reference_code}`, {
        headers: {
          Authorization: `Bearer ${TOKEN}`,
          "Content-Type": "application/json",
        },
      });
      setRefresh((prev) => !prev);
      alert(response.data.message);
    } catch (error: any) {
      alert("Error al eliminar: " + (error?.response?.data?.message || error.message));
    }
  };

  const downloadPDF = async (number: string) => {
    try {
      const TOKEN = sessionStorage.getItem('token'); // Cambiar de localStorage a sessionStorage y de 'access_token' a 'token'
      
      if (!TOKEN) {
        alert('Token de acceso no encontrado');
        return;
      }
  
      console.log('Descargando PDF para:', number);
      
      const response = await fetch(`https://api-sandbox.factus.com.co/v1/bills/download-pdf/${number}`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${TOKEN}`,
          'Accept': 'application/json'
        }
      });
  
      if (!response.ok) {
        throw new Error(`Error HTTP: ${response.status}`);
      }
  
      // Parsear la respuesta JSON
      const jsonResponse = await response.json();
      console.log('Respuesta de la API:', jsonResponse);
  
      if (jsonResponse.status !== 'OK' || !jsonResponse.data?.pdf_base_64_encoded) {
        throw new Error(jsonResponse.message || 'PDF no disponible en la respuesta');
      }
  
      // Decodificar el base64 y crear el blob
      const base64Data = jsonResponse.data.pdf_base_64_encoded;
      const binaryString = atob(base64Data);
      const bytes = new Uint8Array(binaryString.length);
      
      for (let i = 0; i < binaryString.length; i++) {
        bytes[i] = binaryString.charCodeAt(i);
      }
  
      const blob = new Blob([bytes], { type: 'application/pdf' });
      
      if (blob.size === 0) {
        throw new Error('El PDF descargado está vacío');
      }
  
      console.log('PDF creado exitosamente, tamaño:', blob.size, 'bytes');
  
      // Crear y descargar el archivo
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = jsonResponse.data.file_name ? `${jsonResponse.data.file_name}.pdf` : `factura_${number}.pdf`;
  
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      console.log('Descarga completada exitosamente');
      
    } catch (error) {
      console.error('Error al descargar PDF:', error);
      alert(`Error al descargar el PDF: ${error.message}`);
    }
  };

  useEffect(() => {
    const fetchInvoices = async () => {
      setLoading(true);
      if (!TOKEN) return;

      try {
        const response = await axios.get(`/v1/bills?page=1`, {
          headers: {
            Authorization: `Bearer ${TOKEN}`,
          },
        });
        const invoices = response.data?.data?.data;
        if (Array.isArray(invoices)) {
          setData(invoices);
        } else {
          console.warn("La estructura de datos no es válida");
          setData([]);
        }
      } catch (error) {
        console.error("Error al obtener las facturas:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchInvoices();
  }, [refresh]);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p className="loading-text">Cargando facturas...</p>
      </div>
    );
  }

  return (
    <div className="invoice-list-container">
      {/* Header */}
      <div className="list-header">
        <div className="header-content">
          <h1 className="page-title"> Gestión de Facturas</h1>
          <p className="page-subtitle">Administra y descarga tus facturas electrónicas</p>
        </div>
        <button
          onClick={() => navigate("/form")}
          className="btn btn-primary create-btn"
        >
          Nueva Factura
        </button>
      </div>

      <div className="table-container">
        <div className="table-header">
          <h2 className="table-title">Lista de Facturas</h2>
        </div>
        
        <div className="table-wrapper">
          <table className="invoice-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Información</th>
                <th>Cliente</th>
                <th>API Client</th>
                <th>Código Ref.</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {data.map((invoice) => (
                <tr key={invoice.id}>
                  <td className="id-cell">{invoice.id}</td>
                  <td className="info-cell">
                    <div className="invoice-info">
                      <div className="invoice-name">{invoice.graphic_representation_name}</div>
                      <div className="invoice-date">{new Date(invoice.created_at).toLocaleDateString()}</div>
                      <div className="invoice-number">#{invoice.number}</div>
                    </div>
                  </td>
                  <td className="client-cell">{invoice.email}</td>
                  <td className="api-cell">{invoice.api_client_name}</td>
                  <td className="reference-cell">
                    <code className="reference-code">{invoice.reference_code}</code>
                  </td>
                  <td className="status-cell">
                    <span className={`status-badge ${
                      invoice.status === 1 ? 'status-validated' : 'status-pending'
                    }`}>
                      <span className="status-dot"></span>
                      {invoice.status === 1 ? 'Validada' : 'Pendiente'}
                    </span>
                  </td>
                  <td className="actions-cell">
                    <div className="action-buttons">
                      <button
                        className="action-btn download-btn"
                        title="Descargar PDF"
                        onClick={() => downloadPDF(invoice.number)}
                      >
                        <InboxArrowDownIcon className="action-icon" />
                      </button>
                      <button
                        className="action-btn delete-btn"
                        title="Eliminar factura"
                        onClick={() => deleteInvoice(invoice.reference_code)}
                      >
                        <svg className="action-icon" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M19 7a1 1 0 0 0-1 1v11.191A1.92 1.92 0 0 1 15.99 21H8.01A1.92 1.92 0 0 1 6 19.191V8a1 1 0 0 0-2 0v11.191A3.918 3.918 0 0 0 8.01 23h7.98A3.918 3.918 0 0 0 20 19.191V8a1 1 0 0 0-1-1Zm1-3h-4V2a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v2H4a1 1 0 0 0 0 2h16a1 1 0 0 0 0-2ZM10 4V3h4v1Z" />
                          <path d="M11 17v-7a1 1 0 0 0-2 0v7a1 1 0 0 0 2 0Zm4 0v-7a1 1 0 0 0-2 0v7a1 1 0 0 0 2 0Z" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
