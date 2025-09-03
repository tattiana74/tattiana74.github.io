import { useState } from "react";
import "../../css/Factura.css";

interface Cliente {
  identification: string;
  dv: string;
  names: string;
  address: string;
  email: string;
  phone: string;
  legal_organization_id: number;
  tribute_id: number;
  identification_document_id: number;
  municipality_id: number;
}

interface Item {
  code_reference: string;
  name: string;
  quantity: number;
  discount_rate: number;
  price: number;
  tax_rate: string;
  unit_measure_id: number;
  standard_code_id: number;
  is_excluded: number;
  tribute_id: number;
  withholding_taxes: never[];
}

interface FacturaState {
  document: string;
  numbering_range_id: number;
  reference_code: string;
  observation: string;
  payment_method_code: number;
  customer: Cliente;
  items: Item[];
}

interface FacturaProps {
  accessToken: string;
  setMensaje: (mensaje: string) => void;
  onBackToListado: () => void;
}

const Factura: React.FC<FacturaProps> = ({ accessToken, setMensaje, onBackToListado }) => {
  const [factura, setFactura] = useState<FacturaState>({
    document: "01",
    numbering_range_id: 8,
    reference_code: "FACT-" + new Date().getTime(),
    observation: "",
    payment_method_code: 10,
    customer: {
      identification: "",
      dv: "",
      names: "",
      address: "",
      email: "",
      phone: "",
      legal_organization_id: 2,
      tribute_id: 21,
      identification_document_id: 3,
      municipality_id: 980,
    },
    items: [{
      code_reference: "",
      name: "",
      quantity: 1,
      discount_rate: 0,
      price: 0,
      tax_rate: "19.00",
      unit_measure_id: 70,
      standard_code_id: 1,
      is_excluded: 0,
      tribute_id: 1,
      withholding_taxes: [],
    }],
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    if (name.startsWith("customer.")) {
      const field = name.split(".")[1] as keyof Cliente;
      setFactura(prev => ({
        ...prev,
        customer: { ...prev.customer, [field]: value },
      }));
    } else if (name.startsWith("items.")) {
      const [ , index, field ] = name.split(".");
      const idx = parseInt(index);
      if (isNaN(idx)) return;

      setFactura(prev => {
        const updatedItems = [...prev.items];
        const key = field as keyof Item;
        updatedItems[idx] = {
          ...updatedItems[idx],
          [key]: ["price", "discount_rate", "quantity"].includes(field)
            ? parseFloat(value) || 0
            : value,
        };
        return { ...prev, items: updatedItems };
      });
    } else {
      setFactura(prev => ({ ...prev, [name]: value }));
    }
  };

  const enviarFactura = async () => {
    if (!accessToken) {
      setMensaje("Debes iniciar sesión primero.");
      return;
    }

    try {
      const response = await fetch("https://api-sandbox.factus.com.co/v1/bills/validate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify(factura),
      });

      const result = await response.json();
      if (!response.ok) throw new Error(JSON.stringify(result));

      setMensaje("Factura enviada correctamente.");
    } catch (error) {
      setMensaje(`Error al enviar la factura: ${error}`);
    }
  };

  return (
    <div className="factura-container">
      <div className="form-header">
        <h2 className="form-title"> Crear Nueva Factura</h2>
      </div>

      <div className="form-content">
        <div className="form-section">
          <h3 className="section-title"> Datos del Cliente</h3>
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Identificación *</label>
              <input 
                type="text" 
                name="customer.identification" 
                className="form-input required"
                placeholder="Número de identificación"
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Nombre Completo *</label>
              <input 
                type="text" 
                name="customer.names" 
                className="form-input required"
                placeholder="Nombre completo del cliente"
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Dirección *</label>
              <input 
                type="text" 
                name="customer.address" 
                className="form-input required"
                placeholder="Dirección completa"
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Email *</label>
              <input 
                type="email" 
                name="customer.email" 
                className="form-input required"
                placeholder="correo@ejemplo.com"
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Teléfono</label>
              <input 
                type="tel" 
                name="customer.phone" 
                className="form-input"
                placeholder="Número de teléfono"
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        <div className="form-section">
          <h3 className="section-title"> Productos y Servicios</h3>
          {factura.items.map((item, index) => (
            <div key={index} className="product-card">
              <div className="product-header">
                <span className="product-number">Producto #{index + 1}</span>
              </div>
              <div className="product-grid">
                <div className="form-group">
                  <label className="form-label">Código *</label>
                  <input 
                    type="text" 
                    name={`items.${index}.code_reference`} 
                    className="form-input required"
                    placeholder="Código del producto"
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Nombre del Producto *</label>
                  <input 
                    type="text" 
                    name={`items.${index}.name`} 
                    className="form-input required"
                    placeholder="Descripción del producto"
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Cantidad *</label>
                  <input 
                    type="number" 
                    name={`items.${index}.quantity`} 
                    className="form-input required"
                    placeholder="1"
                    min="1"
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Precio Unitario *</label>
                  <input 
                    type="number" 
                    name={`items.${index}.price`} 
                    className="form-input required"
                    placeholder="0.00"
                    min="0"
                    step="0.01"
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Descuento (%)</label>
                  <input 
                    type="number" 
                    name={`items.${index}.discount_rate`} 
                    className="form-input"
                    placeholder="0"
                    min="0"
                    max="100"
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div className="product-summary">
                <span className="subtotal">
                  Subtotal: ${((item.price * item.quantity) * (1 - item.discount_rate / 100)).toFixed(2)}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Total */}
        <div className="total-section">
          <div className="total-card">
            <h3 className="total-title"> Total de la Factura</h3>
            <div className="total-amount">
              ${factura.items.reduce((total, item) =>
                total + item.price * item.quantity * (1 - item.discount_rate / 100),
                0
              ).toFixed(2)}
            </div>
          </div>
        </div>

        <div className="form-actions">
          <button type="button" className="btn btn-secondary" onClick={onBackToListado}>
            ← Volver al Listado
          </button>
          <button type="button" className="btn btn-primary" onClick={enviarFactura}>
            Enviar Factura
          </button>
        </div>
      </div>
    </div>
);
};

export default Factura;
