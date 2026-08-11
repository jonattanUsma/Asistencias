// // src/App.jsx
// import React, { useState } from 'react';
// import { supabase } from './supabaseClient';
// import { QRCodeSVG } from 'qrcode.react';

// function App() {
//   // Estado para controlar la pestaña activa: 'registro' o 'ver-qr'
//   const [activeTab, setActiveTab] = useState('registro');
  
//   // Estados para el formulario de registro
//   const [registroData, setRegistroData] = useState({ nombre: '', cedula: '', correo: '' });
  
//   // Estados para la consulta de QR existente
//   const [consultaCedula, setConsultaCedula] = useState('');
  
//   const [loading, setLoading] = useState(false);
//   const [qrData, setQrData] = useState(null);
//   const [message, setMessage] = useState({ type: '', text: '' });

//   // Manejar cambios en los inputs de registro
//   const handleRegistroChange = (e) => {
//     setRegistroData({ ...registroData, [e.target.name]: e.target.value });
//   };

//   // Limpiar estados al cambiar de pestaña
//   const cambiarPestaña = (tab) => {
//     setActiveTab(tab);
//     setQrData(null);
//     setMessage({ type: '', text: '' });
//     setConsultaCedula('');
//   };

//   // FLUJO 1: Registrar nuevo estudiante
//   const handleRegistroSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setMessage({ type: '', text: '' });
//     setQrData(null);

//     try {
//       const { data, error } = await supabase
//         .from('estudiantes')
//         .insert([
//           { 
//             nombre_completo: registroData.nombre, 
//             cedula: registroData.cedula, 
//             correo: registroData.correo 
//           }
//         ])
//         .select();

//       if (error) {
//         // Capturar si la cédula o correo ya existen (violación de unicidad)
//         if (error.code === '23505') {
//           throw new Error('Esta cédula o correo ya se encuentra registrado. Ve a la pestaña "Mi QR".');
//         }
//         throw error;
//       }

//       if (data && data.length > 0) {
//         const infoParaQR = {
//           id: data[0].id,
//           nombre: data[0].nombre_completo,
//           cedula: data[0].cedula,
//           correo: data[0].correo
//         };
//         setQrData(JSON.stringify(infoParaQR));
//         setMessage({ type: 'success', text: '¡Registro exitoso! Aquí tienes tu código QR.' });
//       }
//     } catch (error) {
//       console.error(error);
//       setMessage({ type: 'error', text: error.message || 'No se pudo procesar el registro.' });
//     } finally {
//       setLoading(false);
//     }
//   };

//   // FLUJO 2: Consultar estudiante existente por Cédula
//   const handleConsultaSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setMessage({ type: '', text: '' });
//     setQrData(null);

//     try {
//       const { data, error } = await supabase
//         .from('estudiantes')
//         .select('*')
//         .eq('cedula', consultaCedula)
//         .single(); // Esperamos una única fila

//       if (error) {
//         throw new Error('No se encontró ningún estudiante registrado con esa cédula.');
//       }

//       if (data) {
//         const infoParaQR = {
//           id: data.id,
//           nombre: data.nombre_completo,
//           cedula: data.cedula,
//           correo: data.correo
//         };
//         setQrData(JSON.stringify(infoParaQR));
//         setMessage({ type: 'success', text: '¡Código QR recuperado con éxito!' });
//       }
//     } catch (error) {
//       console.error(error);
//       setMessage({ type: 'error', text: error.message });
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div style={{ maxWidth: '500px', margin: '50px auto', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
//       <h2 style={{ textAlign: 'center', color: '#333' }}>Control de Asistencia Clase</h2>
      
//       {/* Botones de las Pestañas */}
//       <div style={{ display: 'flex', marginBottom: '25px', borderBottom: '2px solid #ccc' }}>
//         <button
//           onClick={() => cambiarPestaña('registro')}
//           style={{
//             flex: 1,
//             padding: '12px',
//             cursor: 'pointer',
//             background: 'none',
//             border: 'none',
//             fontWeight: 'bold',
//             fontSize: '16px',
//             color: activeTab === 'registro' ? '#0070f3' : '#666',
//             borderBottom: activeTab === 'registro' ? '3px solid #0070f3' : 'none',
//           }}
//         >
//           Nuevo Registro
//         </button>
//         <button
//           onClick={() => cambiarPestaña('ver-qr')}
//           style={{
//             flex: 1,
//             padding: '12px',
//             cursor: 'pointer',
//             background: 'none',
//             border: 'none',
//             fontWeight: 'bold',
//             fontSize: '16px',
//             color: activeTab === 'ver-qr' ? '#0070f3' : '#666',
//             borderBottom: activeTab === 'ver-qr' ? '3px solid #0070f3' : 'none',
//           }}
//         >
//           Ver mi QR
//         </button>
//       </div>

//       {/* CONTENIDO VISTA 1: FORMULARIO DE REGISTRO */}
//       {activeTab === 'registro' && (
//         <form onSubmit={handleRegistroSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
//           <div>
//             <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Nombre Completo:</label>
//             <input
//               type="text"
//               name="nombre"
//               value={registroData.nombre}
//               onChange={handleRegistroChange}
//               required
//               style={{ width: '100%', padding: '10px', boxSizing: 'border-box', borderRadius: '5px', border: '1px solid #ccc' }}
//             />
//           </div>

//           <div>
//             <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Cédula / Documento:</label>
//             <input
//               type="text"
//               name="cedula"
//               value={registroData.cedula}
//               onChange={handleRegistroChange}
//               required
//               style={{ width: '100%', padding: '10px', boxSizing: 'border-box', borderRadius: '5px', border: '1px solid #ccc' }}
//             />
//           </div>

//           <div>
//             <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Correo Electrónico:</label>
//             <input
//               type="email"
//               name="correo"
//               value={registroData.correo}
//               onChange={handleRegistroChange}
//               required
//               style={{ width: '100%', padding: '10px', boxSizing: 'border-box', borderRadius: '5px', border: '1px solid #ccc' }}
//             />
//           </div>

//           <button 
//             type="submit" 
//             disabled={loading}
//             style={{ padding: '12px', background: '#0070f3', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold' }}
//           >
//             {loading ? 'Procesando...' : 'Registrarse y Generar QR'}
//           </button>
//         </form>
//       )}

//       {/* CONTENIDO VISTA 2: CONSULTA DE QR */}
//       {activeTab === 'ver-qr' && (
//         <form onSubmit={handleConsultaSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
//           <p style={{ color: '#555', fontSize: '14px', marginBottom: '10px' }}>
//             Si ya te has registrado antes, ingresa tu número de cédula para recuperar tu código QR de asistencia.
//           </p>
//           <div>
//             <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Número de Cédula:</label>
//             <input
//               type="text"
//               value={consultaCedula}
//               onChange={(e) => setConsultaCedula(e.target.value)}
//               required
//               placeholder="Ej: 12345678"
//               style={{ width: '100%', padding: '10px', boxSizing: 'border-box', borderRadius: '5px', border: '1px solid #ccc' }}
//             />
//           </div>

//           <button 
//             type="submit" 
//             disabled={loading}
//             style={{ padding: '12px', background: '#4cae4c', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold' }}
//           >
//             {loading ? 'Buscando...' : 'Obtener mi QR'}
//           </button>
//         </form>
//       )}

//       {/* MENSAJES DE RESPUESTA */}
//       {message.text && (
//         <p style={{ marginTop: '20px', color: message.type === 'success' ? 'green' : 'red', fontWeight: 'bold', textAlign: 'center' }}>
//           {message.text}
//         </p>
//       )}

//       {/* RENDERIZADO DEL CÓDIGO QR GENERADO */}
//       {qrData && (
//         <div style={{ marginTop: '30px', textAlign: 'center', padding: '20px', border: '2px dashed #0070f3', borderRadius: '10px', backgroundColor: '#f9f9f9' }}>
//           <h3 style={{ color: '#333', marginBottom: '15px' }}>Tu Código QR de Asistencia</h3>
//           <div style={{ background: '#fff', padding: '16px', display: 'inline-block', borderRadius: '5px', boxShadow: '0 0 10px rgba(0,0,0,0.1)' }}>
//             <QRCodeSVG value={qrData} size={200} includeMargin={true} />
//           </div>
//           <p style={{ fontSize: '13px', color: '#666', marginTop: '15px', lineHeight: '1.4' }}>
//             Tómale una captura de pantalla o muéstralo directamente desde aquí al docente al ingresar a clase.
//           </p>
//         </div>
//       )}
//     </div>
//   );
// }

// export default App;

// src/App.jsx
import React, { useState, useEffect } from 'react';
import { supabase } from './supabaseClient';
import { QRCodeSVG } from 'qrcode.react';

function App() {
  const [activeTab, setActiveTab] = useState('registro');

  // Estado para almacenar los grupos desde la base de datos
  const [grupos, setGrupos] = useState([]);

  // Estados para el formulario de registro
  const [registroData, setRegistroData] = useState({ 
    nombre: '', 
    cedula: '', 
    correo: '', 
    grupo: '' 
  });

  // Estados para la consulta avanzada
  const [tipoFiltro, setTipoFiltro] = useState('cedula');
  const [busquedaCedula, setBusquedaCedula] = useState('');
  const [busquedaNombre, setBusquedaNombre] = useState('');
  const [busquedaFecha, setBusquedaFecha] = useState('');
  const [resultadosBusqueda, setResultadosBusqueda] = useState([]);

  const [loading, setLoading] = useState(false);
  const [qrData, setQrData] = useState(null);
  const [estudianteActivo, setEstudianteActivo] = useState(null);
  const [message, setMessage] = useState({ type: '', text: '' });

  // 1. CARGAR GRUPOS DESDE SUPABASE Y DESDE LOCALSTORAGE AL INICIAR
  useEffect(() => {
    fetchGrupos();

    // Recuperar caché si existe
    const savedQR = localStorage.getItem('estudiante_qr_data');
    const savedEstudiante = localStorage.getItem('estudiante_info');
    if (savedQR && savedEstudiante) {
      setQrData(savedQR);
      setEstudianteActivo(JSON.parse(savedEstudiante));
    }
  }, []);

  // Función para obtener la lista de grupos predefinidos
  const fetchGrupos = async () => {
    try {
      const { data, error } = await supabase
        .from('grupos')
        .select('*')
        .order('nombre', { ascending: true });

      if (error) throw error;

      if (data && data.length > 0) {
        setGrupos(data);
        // Establecer el primer grupo por defecto
        setRegistroData((prev) => ({ ...prev, grupo: data[0].nombre }));
      }
    } catch (error) {
      console.error('Error cargando grupos:', error.message);
    }
  };

  const handleRegistroChange = (e) => {
    setRegistroData({ ...registroData, [e.target.name]: e.target.value });
  };

  const cambiarPestaña = (tab) => {
    setActiveTab(tab);
    setMessage({ type: '', text: '' });
    setBusquedaCedula('');
    setBusquedaNombre('');
    setBusquedaFecha('');
    setResultadosBusqueda([]);
  };

  const guardarEnCache = (infoObj) => {
    const jsonQR = JSON.stringify(infoObj);
    setQrData(jsonQR);
    setEstudianteActivo(infoObj);
    localStorage.setItem('estudiante_qr_data', jsonQR);
    localStorage.setItem('estudiante_info', JSON.stringify(infoObj));
  };

  const limpiarCacheLocal = () => {
    localStorage.removeItem('estudiante_qr_data');
    localStorage.removeItem('estudiante_info');
    setQrData(null);
    setEstudianteActivo(null);
    setMessage({ type: 'info', text: 'Se ha borrado la sesión guardada en este equipo.' });
  };

  // 2. REGISTRAR ESTUDIANTE CON EL GRUPO SELECCIONADO
  const handleRegistroSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    const cedulaSanitizada = registroData.cedula.replace(/\D/g, '');
    const correoSanitizado = registroData.correo.trim().toLowerCase();
    const nombreSanitizado = registroData.nombre.trim();

    if (!cedulaSanitizada) {
      setMessage({ type: 'error', text: 'La cédula debe contener únicamente números.' });
      setLoading(false);
      return;
    }

    try {
      const { data, error } = await supabase
        .from('estudiantes')
        .insert([
          { 
            nombre_completo: nombreSanitizado, 
            cedula: cedulaSanitizada, 
            correo: correoSanitizado,
            grupo: registroData.grupo
          }
        ])
        .select();

      if (error) {
        if (error.code === '23505') {
          throw new Error('Esta cédula o correo ya se encuentra registrado. Ve a "Buscar / Ver QR".');
        }
        throw error;
      }

      if (data && data.length > 0) {
        const infoEstudiante = {
          id: data[0].id,
          nombre: data[0].nombre_completo,
          cedula: data[0].cedula,
          correo: data[0].correo,
          grupo: data[0].grupo
        };
        guardarEnCache(infoEstudiante);
        setMessage({ type: 'success', text: '¡Registro exitoso! Guardado en este dispositivo.' });
        setRegistroData({ 
          nombre: '', 
          cedula: '', 
          correo: '', 
          grupo: grupos.length > 0 ? grupos[0].nombre : '' 
        });
      }
    } catch (error) {
      console.error(error);
      setMessage({ type: 'error', text: error.message || 'No se pudo procesar el registro.' });
    } finally {
      setLoading(false);
    }
  };

  // 3. BÚSQUEDA / CONSULTA
  const handleConsultaSubmit = async (e) => {
    if (e) e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });
    setResultadosBusqueda([]);

    try {
      let query = supabase.from('estudiantes').select('*');

      if (tipoFiltro === 'cedula') {
        const cedulaLimpia = busquedaCedula.replace(/\D/g, '');
        if (!cedulaLimpia) throw new Error('Ingresa un número de cédula válido.');
        query = query.eq('cedula', cedulaLimpia);
      } else if (tipoFiltro === 'nombre') {
        if (!busquedaNombre.trim()) return;
        query = query.ilike('nombre_completo', `%${busquedaNombre.trim()}%`);
      } else if (tipoFiltro === 'fecha') {
        if (!busquedaFecha) throw new Error('Selecciona una fecha de búsqueda.');
        const inicioDia = `${busquedaFecha}T00:00:00.000Z`;
        const finDia = `${busquedaFecha}T23:59:59.999Z`;
        query = query.gte('created_at', inicioDia).lte('created_at', finDia);
      }

      const { data, error } = await query;
      if (error) throw error;

      if (!data || data.length === 0) {
        setMessage({ type: 'error', text: 'No se encontraron estudiantes con ese criterio.' });
      } else {
        setResultadosBusqueda(data);
        if (data.length === 1) {
          seleccionarEstudianteParaQR(data[0]);
        }
      }
    } catch (error) {
      console.error(error);
      setMessage({ type: 'error', text: error.message });
    } finally {
      setLoading(false);
    }
  };

  // Debounce para búsqueda por nombre
  useEffect(() => {
    if (tipoFiltro === 'nombre' && busquedaNombre.trim().length >= 2) {
      const timer = setTimeout(() => {
        handleConsultaSubmit();
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [busquedaNombre, tipoFiltro]);

  const seleccionarEstudianteParaQR = (estudiante) => {
    const infoEstudiante = {
      id: estudiante.id,
      nombre: estudiante.nombre_completo,
      cedula: estudiante.cedula,
      correo: estudiante.correo,
      grupo: estudiante.grupo
    };
    guardarEnCache(infoEstudiante);
    setMessage({ type: 'success', text: `QR seleccionado para ${estudiante.nombre_completo}` });
  };

  // 4. DESCARGA DE QR COMO PNG
  const descargarQR = () => {
    const svgElement = document.getElementById('qr-svg-code');
    if (!svgElement) return;

    const svgData = new XMLSerializer().serializeToString(svgElement);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();

    const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);

    img.onload = () => {
      canvas.width = img.width + 40;
      canvas.height = img.height + 40;
      
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 20, 20);

      const pngUrl = canvas.toDataURL('image/png');
      const downloadLink = document.createElement('a');
      downloadLink.href = pngUrl;
      downloadLink.download = `QR_Asistencia_${estudianteActivo?.cedula || 'estudiante'}.png`;
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
      URL.revokeObjectURL(url);
    };

    img.src = url;
  };

  return (
    <div style={{ maxWidth: '520px', margin: '40px auto', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h2 style={{ textAlign: 'center', color: '#333' }}>Control de Asistencia</h2>

      {/* Navegación por pestañas */}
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
            fontSize: '15px',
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
            fontSize: '15px',
            color: activeTab === 'ver-qr' ? '#0070f3' : '#666',
            borderBottom: activeTab === 'ver-qr' ? '3px solid #0070f3' : 'none',
          }}
        >
          Buscar / Ver QR
        </button>
      </div>

      {/* REGISTRO DE ESTUDIANTES */}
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
              placeholder="Ej: Juan Pérez"
              style={{ width: '100%', padding: '10px', boxSizing: 'border-box', borderRadius: '5px', border: '1px solid #ccc' }}
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Cédula / Documento:</label>
            <input
              type="text"
              name="cedula"
              value={registroData.cedula}
              onChange={(e) => setRegistroData({ ...registroData, cedula: e.target.value.replace(/\D/g, '') })}
              required
              placeholder="Ej: 1012345678"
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
              placeholder="estudiante@correo.com"
              style={{ width: '100%', padding: '10px', boxSizing: 'border-box', borderRadius: '5px', border: '1px solid #ccc' }}
            />
          </div>

          {/* DESPLEGABLE CON GRUPOS DESDE LA TABLA DE SUPABASE */}
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Grupo / Asignatura:</label>
            <select
              name="grupo"
              value={registroData.grupo}
              onChange={handleRegistroChange}
              style={{ width: '100%', padding: '10px', boxSizing: 'border-box', borderRadius: '5px', border: '1px solid #ccc', backgroundColor: '#fff' }}
            >
              {grupos.map((g) => (
                <option key={g.id} value={g.nombre}>
                  {g.nombre}
                </option>
              ))}
            </select>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            style={{ padding: '12px', background: '#0070f3', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold', marginTop: '10px' }}
          >
            {loading ? 'Procesando...' : 'Registrarse y Generar QR'}
          </button>
        </form>
      )}

      {/* BÚSQUEDA Y CONSULTA */}
      {activeTab === 'ver-qr' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Buscar estudiante por:</label>
            <select
              value={tipoFiltro}
              onChange={(e) => {
                setTipoFiltro(e.target.value);
                setResultadosBusqueda([]);
                setMessage({ type: '', text: '' });
              }}
              style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc', backgroundColor: '#fff' }}
            >
              <option value="cedula">Cédula / Documento</option>
              <option value="nombre">Nombre (Búsqueda en vivo)</option>
              <option value="fecha">Fecha de Registro</option>
            </select>
          </div>

          <form onSubmit={handleConsultaSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {tipoFiltro === 'cedula' && (
              <input
                type="text"
                value={busquedaCedula}
                onChange={(e) => setBusquedaCedula(e.target.value.replace(/\D/g, ''))}
                placeholder="Ingresa la cédula"
                style={{ width: '100%', padding: '10px', boxSizing: 'border-box', borderRadius: '5px', border: '1px solid #ccc' }}
              />
            )}

            {tipoFiltro === 'nombre' && (
              <input
                type="text"
                value={busquedaNombre}
                onChange={(e) => setBusquedaNombre(e.target.value)}
                placeholder="Escribe el nombre del estudiante..."
                style={{ width: '100%', padding: '10px', boxSizing: 'border-box', borderRadius: '5px', border: '1px solid #ccc' }}
              />
            )}

            {tipoFiltro === 'fecha' && (
              <input
                type="date"
                value={busquedaFecha}
                onChange={(e) => setBusquedaFecha(e.target.value)}
                style={{ width: '100%', padding: '10px', boxSizing: 'border-box', borderRadius: '5px', border: '1px solid #ccc' }}
              />
            )}

            {tipoFiltro !== 'nombre' && (
              <button 
                type="submit" 
                disabled={loading}
                style={{ padding: '10px', background: '#4cae4c', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}
              >
                {loading ? 'Buscando...' : 'Buscar'}
              </button>
            )}
          </form>

          {resultadosBusqueda.length > 1 && (
            <div style={{ marginTop: '10px' }}>
              <p style={{ fontSize: '14px', fontWeight: 'bold', color: '#555' }}>Coincidencias encontradas (selecciona uno):</p>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, maxHeight: '180px', overflowY: 'auto', border: '1px solid #ddd', borderRadius: '5px' }}>
                {resultadosBusqueda.map((est) => (
                  <li 
                    key={est.id}
                    onClick={() => seleccionarEstudianteParaQR(est)}
                    style={{ padding: '10px', borderBottom: '1px solid #eee', cursor: 'pointer', backgroundColor: '#fff', transition: 'background 0.2s' }}
                    onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#f0f7ff'}
                    onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#fff'}
                  >
                    <strong>{est.nombre_completo}</strong> - Cédula: {est.cedula} {est.grupo ? `(${est.grupo})` : ''}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* MENSAJES */}
      {message.text && (
        <p style={{ marginTop: '15px', color: message.type === 'success' ? 'green' : message.type === 'info' ? '#0070f3' : 'red', fontWeight: 'bold', textAlign: 'center' }}>
          {message.text}
        </p>
      )}

      {/* VISUALIZADOR DE CÓDIGO QR */}
      {qrData && (
        <div style={{ marginTop: '25px', textAlign: 'center', padding: '20px', border: '2px dashed #0070f3', borderRadius: '10px', backgroundColor: '#f9f9f9' }}>
          <h3 style={{ color: '#333', marginBottom: '5px' }}>Tu Código QR de Asistencia</h3>
          {estudianteActivo && (
            <p style={{ fontSize: '14px', color: '#555', marginBottom: '15px' }}>
              <strong>Estudiante:</strong> {estudianteActivo.nombre}<br/>
              <strong>Cédula:</strong> {estudianteActivo.cedula} | <strong>Grupo:</strong> {estudianteActivo.grupo || 'Sin asignar'}
            </p>
          )}

          <div style={{ background: '#fff', padding: '16px', display: 'inline-block', borderRadius: '5px', boxShadow: '0 0 10px rgba(0,0,0,0.1)' }}>
            <QRCodeSVG id="qr-svg-code" value={qrData} size={200} includeMargin={true} />
          </div>

          <div style={{ marginTop: '15px', display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              onClick={descargarQR}
              style={{ padding: '10px 15px', background: '#28a745', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold', fontSize: '14px' }}
            >
              📥 Descargar QR (PNG)
            </button>
            <button
              onClick={limpiarCacheLocal}
              style={{ padding: '10px 15px', background: '#dc3545', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold', fontSize: '14px' }}
            >
              🗑️ Limpiar de este equipo
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;