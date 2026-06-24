// src/App.jsx
import React, { useState } from 'react';
import { supabase } from './supabaseClient';
import { QRCodeSVG } from 'qrcode.react';

function App() {
  // Estado para controlar la pestaña activa: 'registro' o 'ver-qr'
  const [activeTab, setActiveTab] = useState('registro');
  
  // Estados para el formulario de registro
  const [registroData, setRegistroData] = useState({ nombre: '', cedula: '', correo: '' });
  
  // Estados para la consulta de QR existente
  const [consultaCedula, setConsultaCedula] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [qrData, setQrData] = useState(null);
  const [message, setMessage] = useState({ type: '', text: '' });

  // Manejar cambios en los inputs de registro
  const handleRegistroChange = (e) => {
    setRegistroData({ ...registroData, [e.target.name]: e.target.value });
  };

  // Limpiar estados al cambiar de pestaña
  const cambiarPestaña = (tab) => {
    setActiveTab(tab);
    setQrData(null);
    setMessage({ type: '', text: '' });
    setConsultaCedula('');
  };

  // FLUJO 1: Registrar nuevo estudiante
  const handleRegistroSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });
    setQrData(null);

    try {
      const { data, error } = await supabase
        .from('estudiantes')
        .insert([
          { 
            nombre_completo: registroData.nombre, 
            cedula: registroData.cedula, 
            correo: registroData.correo 
          }
        ])
        .select();

      if (error) {
        // Capturar si la cédula o correo ya existen (violación de unicidad)
        if (error.code === '23505') {
          throw new Error('Esta cédula o correo ya se encuentra registrado. Ve a la pestaña "Mi QR".');
        }
        throw error;
      }

      if (data && data.length > 0) {
        const infoParaQR = {
          id: data[0].id,
          nombre: data[0].nombre_completo,
          cedula: data[0].cedula,
          correo: data[0].correo
        };
        setQrData(JSON.stringify(infoParaQR));
        setMessage({ type: 'success', text: '¡Registro exitoso! Aquí tienes tu código QR.' });
      }
    } catch (error) {
      console.error(error);
      setMessage({ type: 'error', text: error.message || 'No se pudo procesar el registro.' });
    } finally {
      setLoading(false);
    }
  };

  // FLUJO 2: Consultar estudiante existente por Cédula
  const handleConsultaSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });
    setQrData(null);

    try {
      const { data, error } = await supabase
        .from('estudiantes')
        .select('*')
        .eq('cedula', consultaCedula)
        .single(); // Esperamos una única fila

      if (error) {
        throw new Error('No se encontró ningún estudiante registrado con esa cédula.');
      }

      if (data) {
        const infoParaQR = {
          id: data.id,
          nombre: data.nombre_completo,
          cedula: data.cedula,
          correo: data.correo
        };
        setQrData(JSON.stringify(infoParaQR));
        setMessage({ type: 'success', text: '¡Código QR recuperado con éxito!' });
      }
    } catch (error) {
      console.error(error);
      setMessage({ type: 'error', text: error.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '500px', margin: '50px auto', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h2 style={{ textAlign: 'center', color: '#333' }}>Control de Asistencia Clase</h2>
      
      {/* Botones de las Pestañas */}
      <div style={{ display: 'flex', marginBottom: '25px', borderBottom: '2px solid #ccc' }}>
        <button
          onClick={() => cambiarPestaña('registro')}
          style={{
            flex: 1,
            padding: '12px',
            cursor: 'pointer',
            background: 'none',
            border: 'none',
            fontWeight: 'bold',
            fontSize: '16px',
            color: activeTab === 'registro' ? '#0070f3' : '#666',
            borderBottom: activeTab === 'registro' ? '3px solid #0070f3' : 'none',
          }}
        >
          Nuevo Registro
        </button>
        <button
          onClick={() => cambiarPestaña('ver-qr')}
          style={{
            flex: 1,
            padding: '12px',
            cursor: 'pointer',
            background: 'none',
            border: 'none',
            fontWeight: 'bold',
            fontSize: '16px',
            color: activeTab === 'ver-qr' ? '#0070f3' : '#666',
            borderBottom: activeTab === 'ver-qr' ? '3px solid #0070f3' : 'none',
          }}
        >
          Ver mi QR
        </button>
      </div>

      {/* CONTENIDO VISTA 1: FORMULARIO DE REGISTRO */}
      {activeTab === 'registro' && (
        <form onSubmit={handleRegistroSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Nombre Completo:</label>
            <input
              type="text"
              name="nombre"
              value={registroData.nombre}
              onChange={handleRegistroChange}
              required
              style={{ width: '100%', padding: '10px', boxSizing: 'border-box', borderRadius: '5px', border: '1px solid #ccc' }}
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Cédula / Documento:</label>
            <input
              type="text"
              name="cedula"
              value={registroData.cedula}
              onChange={handleRegistroChange}
              required
              style={{ width: '100%', padding: '10px', boxSizing: 'border-box', borderRadius: '5px', border: '1px solid #ccc' }}
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Correo Electrónico:</label>
            <input
              type="email"
              name="correo"
              value={registroData.correo}
              onChange={handleRegistroChange}
              required
              style={{ width: '100%', padding: '10px', boxSizing: 'border-box', borderRadius: '5px', border: '1px solid #ccc' }}
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            style={{ padding: '12px', background: '#0070f3', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold' }}
          >
            {loading ? 'Procesando...' : 'Registrarse y Generar QR'}
          </button>
        </form>
      )}

      {/* CONTENIDO VISTA 2: CONSULTA DE QR */}
      {activeTab === 'ver-qr' && (
        <form onSubmit={handleConsultaSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <p style={{ color: '#555', fontSize: '14px', marginBottom: '10px' }}>
            Si ya te has registrado antes, ingresa tu número de cédula para recuperar tu código QR de asistencia.
          </p>
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Número de Cédula:</label>
            <input
              type="text"
              value={consultaCedula}
              onChange={(e) => setConsultaCedula(e.target.value)}
              required
              placeholder="Ej: 12345678"
              style={{ width: '100%', padding: '10px', boxSizing: 'border-box', borderRadius: '5px', border: '1px solid #ccc' }}
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            style={{ padding: '12px', background: '#4cae4c', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold' }}
          >
            {loading ? 'Buscando...' : 'Obtener mi QR'}
          </button>
        </form>
      )}

      {/* MENSAJES DE RESPUESTA */}
      {message.text && (
        <p style={{ marginTop: '20px', color: message.type === 'success' ? 'green' : 'red', fontWeight: 'bold', textAlign: 'center' }}>
          {message.text}
        </p>
      )}

      {/* RENDERIZADO DEL CÓDIGO QR GENERADO */}
      {qrData && (
        <div style={{ marginTop: '30px', textAlign: 'center', padding: '20px', border: '2px dashed #0070f3', borderRadius: '10px', backgroundColor: '#f9f9f9' }}>
          <h3 style={{ color: '#333', marginBottom: '15px' }}>Tu Código QR de Asistencia</h3>
          <div style={{ background: '#fff', padding: '16px', display: 'inline-block', borderRadius: '5px', boxShadow: '0 0 10px rgba(0,0,0,0.1)' }}>
            <QRCodeSVG value={qrData} size={200} includeMargin={true} />
          </div>
          <p style={{ fontSize: '13px', color: '#666', marginTop: '15px', lineHeight: '1.4' }}>
            Tómale una captura de pantalla o muéstralo directamente desde aquí al docente al ingresar a clase.
          </p>
        </div>
      )}
    </div>
  );
}

export default App;