import { useState, useEffect } from "react";
import { supabase } from "./supabaseClient";
import "./App.css";
import {
  House,
  UserRound,
  UsersRound,
  PhoneCall,
  HeartPulse,
  Pencil,
  ChartNoAxesColumnIncreasing,
  MessageSquareText,
  Eye,
  ClipboardList,
  Headset,
  LogOut,
  CalendarDays,
  FileText,
  CalendarCheck2,
  Stethoscope,
  Pill,
  ShieldCheck,
  Clock3,
  CheckCircle2,
  Send,
  ChevronDown,
  Plus,
  Archive,
  Search,
  Check,
  X,
  Hourglass,
  CirclePlus,
  FileClock,
  FlaskConical,
  FolderOpen,
  FolderHeart,
  Menu,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Mail,
  Phone,
  Wrench,
  ArrowUpRight,
  Info,
} from "lucide-react";

function App() {
  // Estados generales
  const [menuContraido, setMenuContraido] = useState(false);
  const [menuMovilAbierto, setMenuMovilAbierto] = useState(false);
  const [listaSolicitudesMedico, setListaSolicitudesMedico] = useState([]);
  const [solicitudSeleccionada, setSolicitudSeleccionada] = useState(null);
  const [busquedaSolicitud, setBusquedaSolicitud] = useState("");
  const [filtroFechaSolicitud, setFiltroFechaSolicitud] = useState("todas");
  const [filtroEstadoSolicitud, setFiltroEstadoSolicitud] = useState("todos");
  const [paginaSolicitud, setPaginaSolicitud] = useState(1);
  const [actualizandoSolicitud, setActualizandoSolicitud] = useState(false);
  const [listaReportesMedico, setListaReportesMedico] = useState([]);
  const [reporteSeleccionado, setReporteSeleccionado] = useState(null);
  const [busquedaReporte, setBusquedaReporte] = useState("");
  const [filtroEstadoReporte, setFiltroEstadoReporte] = useState("no_archivados"); // "no_archivados", "archivados", "todos"
  const [paginaReporte, setPaginaReporte] = useState(1);
  const [listaCitasMedicas, setListaCitasMedicas] = useState([]);
  const [listaEspecialistas, setListaEspecialistas] = useState([]);
  const [tabCitas, setTabCitas] = useState("programadas"); // "programadas", "por_aprobar", "historial"
  const [busquedaCita, setBusquedaCita] = useState("");
  const [filtroFechaCita, setFiltroFechaCita] = useState("Todas");
  const [filtroTipoCita, setFiltroTipoCita] = useState("Todos");
  const [filtroEstadoCita, setFiltroEstadoCita] = useState("Todos");
  const [citaDetalleModal, setCitaDetalleModal] = useState(null);
  const [prescPacienteId, setPrescPacienteId] = useState("");
const [prescMedicamento, setPrescMedicamento] = useState("");
const [prescFrecuencia, setPrescFrecuencia] = useState("Cada 8 horas");
const [prescFechaInicio, setPrescFechaInicio] = useState("");
const [prescFechaFin, setPrescFechaFin] = useState("");
const [prescEstado, setPrescEstado] = useState("Activo");
const [guardandoPrescripcion, setGuardandoPrescripcion] = useState(false);

const frecuenciasMedicamento = [
  "Cada 6 horas",
  "Cada 8 horas",
  "Cada 12 horas",
  "Cada 24 horas",
  "Antes de cada comida",
  "En ayunas"
];

  // Estados del formulario lateral "Asignar nueva cita"
  const [nuevaCitaPaciente, setNuevaCitaPaciente] = useState("");
  const [nuevaCitaEspecialista, setNuevaCitaEspecialista] = useState("");
  const [nuevaCitaFechaHora, setNuevaCitaFechaHora] = useState("");
  const [nuevaCitaTipo, setNuevaCitaTipo] = useState("Control gastroenterológico");

  const tiposCitaComunes = [
    "Control gastroenterológico",
    "Revisión de resultados",
    "Control de seguimiento",
    "Evaluación de síntomas",
    "Endoscopia / Procedimiento"
  ];
  const [tipoSol, setTipoSol] = useState("Consultar trámite pendiente");
  const [menuSolicitudesAbierto, setMenuSolicitudesAbierto] = useState(false);
  const [descSol, setDescSol] = useState("");
  const [listaSolicitudes, setListaSolicitudes] = useState([]);
  const opcionesSolicitud = [
    {
      texto: "Consultar trámite pendiente",
      icono: FileClock
    },
    {
      texto: "Solicitar reprogramación de una cita",
      icono: CalendarDays
    },
    {
      texto: "Solicitar revisión de un examen",
      icono: FlaskConical
    },
    {
      texto: "Solicitar corrección de información",
      icono: Pencil
    },
    {
      texto: "Otra solicitud administrativa",
      icono: FolderOpen
    }
  ];
  const [listaPacientes, setListaPacientes] = useState([]);
  const [resumenPacientes, setResumenPacientes] = useState({});
  const [cargandoResumenPacientes, setCargandoResumenPacientes] = useState(false);
  const [errorResumenPacientes, setErrorResumenPacientes] = useState("");
  const [seccionMedico, setSeccionMedico] = useState("pacientes"); // "inicio", "citas", "pacientes", "reportes", "soporte"
  const [pacienteSeleccionadoModal, setPacienteSeleccionadoModal] = useState(null); // Para la ventana desplegable de Ver Perfil
  const [formularioPaciente, setFormularioPaciente] = useState({});
  const [editandoPacienteMedico, setEditandoPacienteMedico] = useState(false);
  const [guardandoPacienteMedico, setGuardandoPacienteMedico] = useState(false);
  const [errorEdicionPaciente, setErrorEdicionPaciente] = useState("");
  const [busquedaPaciente, setBusquedaPaciente] = useState(""); // Buscador de pacientes
  const [mostrarFaq, setMostrarFaq] = useState(false);
  const [pantalla, setPantalla] = useState("login");
  const [correo, setCorreo] = useState("");
  const [cedulaId, setCedulaId] = useState(""); 
  const [mensaje, setMensaje] = useState("");
  // Lista predefinida de síntomas gastrointestinales comunes
  const sintomasComunes = [
    "Dolor o ardor en la boca del estómago (epigastrio)",
    "Acidez o reflujo gastroesofágico",
    "Náuseas o ganas de vomitar",
    "Distensión o inflamación abdominal (gases)",
    "Sensación de llenura rápida al comer",
    "Dolor abdominal tipo cólico",
    "Estreñimiento o dificultad para evacuar",
    "Diarrea o heces blandas",
    "Otros"
  ];

  // Estados del formulario de reportes
  const [sintomaSeleccionado, setSintomaSeleccionado] = useState(sintomasComunes[0]);
  const [sintomaOtro, setSintomaOtro] = useState("");
  const [menuSintomasAbierto, setMenuSintomasAbierto] = useState(false);
  const [duracion, setDuracion] = useState(new Date().toISOString().split("T")[0]);
  const [intensidad, setIntensidad] = useState(5); // Escala numérica del 1 al 10
  const [usuarioActivo, setUsuarioActivo] = useState({
    id: "",
    nombre: "Laura Martínez García",
    documento: "No registrado",
    correo: "laura.martinez@ejemplo.com",
    rol: "paciente",
    edad: 32,
    genero: "Femenino",
    contactoNombre: "Carlos Martínez",
    contactoTelefono: "+57 300 123 4567",
    contactoParentesco: "Esposo(a)",
    alergias: "No refiere",
    enfermedadesPrevias: "Gastritis",
    medicamentosHabituales: "Omeprazol",
    grupoSanguineo: "O+"
  });

  // Estado para la edición general del perfil
  const [editandoPerfil, setEditandoPerfil] = useState(false);
  const [tempPerfil, setTempPerfil] = useState({});

  // -------------------------------------------------------------
  // EFECTO DE PERSISTENCIA: Carga el perfil desde Supabase al recargar
  // -------------------------------------------------------------
  useEffect(() => {
    async function verificarSesionActiva() {
      const { data: { session } } = await supabase.auth.getSession();
      if (session) {
        const { data: perfilData } = await supabase
          .from("perfiles")
          .select("*")
          .eq("id", session.user.id)
          .single();

        if (perfilData) {
          setUsuarioActivo({
            id: perfilData.id,
          nombre: perfilData.nombre || "Usuario",
          documento: perfilData.documento || "No registrado", 
          correo: session.user.email, 
          rol: perfilData.rol || "paciente",
          edad: perfilData.edad || 32,
          genero: perfilData.genero || "Femenino",
          contactoNombre: perfilData.contacto_emergencia_nombre || "",
          contactoTelefono: perfilData.contacto_emergencia_telefono || "",
          contactoParentesco: perfilData.contacto_emergencia_parentesco || "",
          alergias: perfilData.alergias || "No refiere",
          enfermedadesPrevias: perfilData.enfermedades_previas || "",
          medicamentosHabituales: perfilData.medicamentos_habituales || "",
          grupoSanguineo: perfilData.grupo_sanguineo || "O+"
          });

          // Redirección automática según el rol guardado en Supabase
          if (perfilData.rol === "especialista") {
            setPantalla("dashboard-especialista");
            setSeccionMedico("inicio");
            cargarResumenInicioMedico();
          } else {
            setPantalla("dashboard-paciente");
            setSeccionPaciente("inicio");
            cargarDatosClinicos(perfilData.id);
            cargarSolicitudes(perfilData.id); // <--- Aquí va el segundo
            cargarCitasPaciente(perfilData.id);
          }
        }
      }
    }
    verificarSesionActiva();
  }, []);
  
  async function cargarCitasPaciente(pacienteId) {
    try {
      console.log("--> 1. ID del paciente autenticado buscando citas:", pacienteId);

      const { data, error } = await supabase
        .from("citas_medicas")
        .select("*")
        .eq("paciente_id", pacienteId);

      if (error) {
        console.error("--> Error de Supabase al traer citas:", error.message);
        return;
      }

      console.log("--> 2. Citas encontradas en la tabla para este ID:", data);
      setCitas(data || []);
    } catch (err) {
      console.error("--> Excepción de conexión:", err);
    }
  }
  async function cargarResumenInicioMedico() {
  await Promise.all([
    cargarPacientesMedico(),
    cargarReportesMedico(),
    cargarDatosCitasMedico(),
    cargarSolicitudesMedico()
  ]);
}

async function asignarMedicamentoPrescripcion(e) {
  e.preventDefault();
  setMensaje("");

  if (
    !prescPacienteId ||
    !prescMedicamento.trim() ||
    !prescFrecuencia ||
    !prescFechaInicio ||
    !prescFechaFin ||
    !prescEstado
  ) {
    setMensaje("Por favor completa todos los campos obligatorios (*) para asignar el medicamento.");
    return;
  }

  if (prescFechaFin < prescFechaInicio) {
    setMensaje("La fecha de fin no puede ser anterior a la fecha de inicio.");
    return;
  }

  setGuardandoPrescripcion(true);
  try {
    const { data, error } = await supabase
      .from("prescripciones_medicas")
      .insert({
        paciente_id: prescPacienteId,
        especialista_id: usuarioActivo.id || null,
        medicamento: prescMedicamento.trim(),
        frecuencia: prescFrecuencia,
        fecha_inicio: prescFechaInicio,
        fecha_fin: prescFechaFin,
        estado: prescEstado
      })
      .select()
      .single();

    if (error) {
      console.error("Error al insertar en prescripciones_medicas:", error.message);
      setMensaje("No se pudo asignar el medicamento: " + error.message);
      return;
    }

    console.log("Prescripción guardada en prescripciones_medicas:", data);
    setPrescMedicamento("");
    setPrescFrecuencia("Cada 8 horas");
    setPrescFechaInicio("");
    setPrescFechaFin("");
    setPrescEstado("Activo");
    setMensaje("Medicamento asignado correctamente en prescripciones médicas.");
  } catch (err) {
    console.error("Error de conexión al asignar medicamento:", err);
    setMensaje("Error de conexión al guardar la prescripción.");
  } finally {
    setGuardandoPrescripcion(false);
  }
}
  async function cargarSolicitudesMedico(pacientesActuales = listaPacientes) {
  try {
    const { data, error } = await supabase
      .from("solicitudes_paciente")
      .select("*")
      .order("creado_en", { ascending: false });

    if (error) {
      console.error("Error al cargar solicitudes_paciente:", error.message);
      return;
    }

    const enriquecidas = (data || []).map((sol) => {
      const pac = pacientesActuales.find((p) => p.id === sol.paciente_id);
      const estaResuelta =
        String(sol.estado || "").toLowerCase() === "resuelta" ||
        String(sol.estado || "").toLowerCase() === "resuelto";

      return {
        ...sol,
        resuelta: estaResuelta,
        paciente: pac || { nombre: "Paciente", documento: "" }
      };
    });

    setListaSolicitudesMedico(enriquecidas);

    if (enriquecidas.length > 0) {
      setSolicitudSeleccionada((prev) => {
        if (!prev) return enriquecidas[0];
        return enriquecidas.find((item) => item.id === prev.id) || enriquecidas[0];
      });
    } else {
      setSolicitudSeleccionada(null);
    }
  } catch (err) {
    console.error("Error de conexión al cargar solicitudes:", err);
  }
}

async function marcarSolicitudResuelta(solicitudId) {
  if (!solicitudId || actualizandoSolicitud) return;
  setActualizandoSolicitud(true);
  setMensaje("");

  try {
    const { data, error } = await supabase
      .from("solicitudes_paciente")
      .update({ estado: "Resuelta" })
      .eq("id", solicitudId)
      .select();

    if (error) {
      console.error("Error al marcar solicitud como resuelta:", error.message);
      setMensaje("No se pudo actualizar la solicitud: " + error.message);
      return;
    }

    setListaSolicitudesMedico((prev) =>
      prev.map((s) =>
        s.id === solicitudId ? { ...s, estado: "Resuelta", resuelta: true } : s
      )
    );

    setSolicitudSeleccionada((prev) =>
      prev && prev.id === solicitudId
        ? { ...prev, estado: "Resuelta", resuelta: true }
        : prev
    );

    setMensaje("Solicitud marcada como resuelta.");
  } catch (err) {
    console.error("Error inesperado al actualizar solicitud:", err);
  } finally {
    setActualizandoSolicitud(false);
  }
}
 async function cargarDatosClinicos(pacienteId) {
  try {
    // 1. Cargar prescripciones médicas asignadas al paciente
    const { data: prescData, error: prescError } = await supabase
      .from("prescripciones_medicas")
      .select("*")
      .eq("paciente_id", pacienteId)
      .order("creado_en", { ascending: false });

    if (prescError) {
      console.error("Error cargando prescripciones_medicas:", prescError.message);
    } else if (prescData) {
      setMedicamentos(
        prescData.map((p) => ({
          id: p.id,
          nombre_medicamento: p.medicamento || p.nombre_medicamento || "Medicamento",
          frecuencia: p.frecuencia || "",
          fecha_inicio: p.fecha_inicio || "",
          fecha_fin: p.fecha_fin || "",
          estado: p.estado || "Activo"
        }))
      );
    }

    // 2. Cargar reportes de síntomas (misma lógica y formato que ya tenías)
    const { data: repData, error: repError } = await supabase
      .from("reportes_sintomas")
      .select("*")
      .eq("paciente_id", pacienteId)
      .order("creado_en", { ascending: false });

    if (repError) {
      console.error("Error cargando reportes_sintomas:", repError.message);
    } else if (repData) {
      setReportes(
        repData.map((r) => ({
          id: r.id.slice(0, 8),
          fecha: new Date(r.creado_en).toLocaleDateString("es-CO"),
          sintoma: `${r.sintoma} · Desde: ${r.duracion} · Intensidad: ${r.intensidad}/10`,
          estado: "Guardado"
        }))
      );
    }
  } catch (err) {
    console.error("Error cargando datos clínicos:", err);
  }
}
  async function cargarDatosCitasMedico() {
    try {
      // 1. Cargar especialistas activos para el selector
      const { data: espData } = await supabase
        .from("perfiles")
        .select("id, nombre")
        .eq("rol", "especialista");

      if (espData) {
        setListaEspecialistas(espData);
        if (espData.length > 0 && !nuevaCitaEspecialista) {
          setNuevaCitaEspecialista(espData[0].id);
        }
      }

      // 2. Cargar citas haciendo join con nombres de paciente y especialista
      const { data: citasData, error } = await supabase
        .from("citas_medicas")
        .select(`
          *,
          paciente:perfiles!citas_medicas_paciente_id_fkey(nombre, documento),
          especialista:perfiles!citas_medicas_especialista_id_fkey(nombre)
        `)
        .order("fecha_hora", { ascending: true });

      if (error) {
        console.error("Error cargando citas:", error.message);
        return;
      }

      if (citasData) {
        setListaCitasMedicas(citasData);
      }
    } catch (err) {
      console.error("Error de conexión en citas:", err);
    }
  }

  async function asignarNuevaCita(e) {
    e.preventDefault();
    setMensaje("");

    if (!nuevaCitaPaciente || !nuevaCitaEspecialista || !nuevaCitaFechaHora) {
      setMensaje("Por favor completa todos los campos obligatorios (*).");
      return;
    }

    try {
      // Generar código consecutivo tipo RG-DEM-006
      const siguienteNum = String(listaCitasMedicas.length + 1).padStart(3, "0");
      const codigoGenerado = `RG-DEM-${siguienteNum}`;

      const { error } = await supabase
        .from("citas_medicas")
        .insert({
          codigo: codigoGenerado,
          paciente_id: nuevaCitaPaciente,
          especialista_id: nuevaCitaEspecialista,
          titulo: nuevaCitaTipo,
          fecha_hora: new Date(nuevaCitaFechaHora).toISOString(),
          estado: "sin aprovar"
        });

      if (error) {
        setMensaje("Error al asignar cita: " + error.message);
        return;
      }

      setNuevaCitaFechaHora("");
      setMensaje(`¡Cita ${codigoGenerado} creada en estado "Sin aprobar"!`);
      cargarDatosCitasMedico();
    } catch (err) {
      console.error(err);
      setMensaje("Error de conexión al asignar la cita.");
    }
  }

  // <--- PEGA AQUÍ LAS FUNCIONES DE REPORTES DE SÍNTOMAS (ESPECIALISTA) --->
  function obtenerSemaforoIntensidad(intensidad) {
    const valor = Number(intensidad) || 0;
    if (valor >= 7) {
      return { etiqueta: "Severo", clase: "severo", colorBg: "#fee2e2", colorTexto: "#b91c1c" };
    }
    if (valor >= 4) {
      return { etiqueta: "Moderado", clase: "moderado", colorBg: "#fef3c7", colorTexto: "#b45309" };
    }
    return { etiqueta: "Leve", clase: "leve", colorBg: "#dcfce7", colorTexto: "#15803d" };
  }

  async function cargarReportesMedico() {
    try {
      const { data, error } = await supabase
        .from("reportes_sintomas")
        .select(`
          *,
          paciente:perfiles!reportes_sintomas_paciente_id_fkey(id, nombre, documento)
        `)
        .order("creado_en", { ascending: false });

      if (error) {
        console.error("Error al cargar reportes médicos:", error.message);
        return;
      }

      const reportesFormateados = data || [];
      setListaReportesMedico(reportesFormateados);

      // Selecciona el primero automáticamente si no hay ninguno activo
      if (reportesFormateados.length > 0 && !reporteSeleccionado) {
        setReporteSeleccionado(reportesFormateados[0]);
      }
    } catch (err) {
      console.error("Error de conexión al cargar reportes:", err);
    }
  }

 async function archivarReporteMedico(reporteId) {
    try {
      console.log("--> Intentando archivar reporte ID:", reporteId);

      const { data, error } = await supabase
        .from("reportes_sintomas")
        .update({ archivado: true })
        .eq("id", reporteId)
        .select();

      console.log("--> Respuesta Supabase update:", { data, error });

      if (error) {
        setMensaje("No se pudo archivar el reporte: " + error.message);
        return;
      }

      setMensaje("Reporte archivado correctamente.");
      const actualizados = listaReportesMedico.map((r) =>
        r.id === reporteId ? { ...r, archivado: true } : r
      );
      setListaReportesMedico(actualizados);

      if (reporteSeleccionado?.id === reporteId) {
        setReporteSeleccionado({ ...reporteSeleccionado, archivado: true });
      }
    } catch (err) {
      console.error("Error al archivar reporte:", err);
    }
  }

  async function actualizarEstadoCita(citaId, nuevoEstado) {
    try {
      const { error } = await supabase
        .from("citas_medicas")
        .update({ estado: nuevoEstado })
        .eq("id", citaId);

      if (error) {
        setMensaje("No se pudo actualizar la cita: " + error.message);
        return;
      }

      setMensaje(`Cita actualizada a: ${nuevoEstado}`);
      cargarDatosCitasMedico();
    } catch (err) {
      console.error(err);
    }
  }
  async function cargarPacientesMedico() {
    try {
      const { data, error } = await supabase
        .from("perfiles")
        .select("*")
        .eq("rol", "paciente");

      if (error) {
        console.error("Error al cargar pacientes:", error.message);
        return;
      }

      if (data) {
        console.log("Pacientes obtenidos de Supabase:", data);
        setListaPacientes(data);
      }
    } catch (err) {
      console.error("Error de conexión al cargar pacientes:", err);
    }
  }

  async function cargarResumenPacientes() {
    setCargandoResumenPacientes(true);
    setErrorResumenPacientes("");
    setResumenPacientes({});

    try {
      const [resultadoCitas, resultadoMedicamentos] =
        await Promise.all([
          supabase
            .from("citas_medicas")
            .select("paciente_id, id"),
          supabase
            .from("prescripciones_medicas")
            .select("paciente_id, id")
        ]);

      if (resultadoCitas.error) {
        throw resultadoCitas.error;
      }

      if (resultadoMedicamentos.error) {
        throw resultadoMedicamentos.error;
      }

      const resumen = {};

      for (const cita of resultadoCitas.data || []) {
        if (!cita.paciente_id) continue;

        if (!resumen[cita.paciente_id]) {
          resumen[cita.paciente_id] = {
            citas: 0,
            medicamentos: 0
          };
        }

        resumen[cita.paciente_id].citas += 1;
      }

      for (const medicamento of resultadoMedicamentos.data || []) {
        if (!medicamento.paciente_id) continue;

        if (!resumen[medicamento.paciente_id]) {
          resumen[medicamento.paciente_id] = {
            citas: 0,
            medicamentos: 0
          };
        }

        resumen[medicamento.paciente_id].medicamentos += 1;
      }

      setResumenPacientes(resumen);
    } catch (error) {
      console.error("Error cargando resumen de pacientes:", error);
      setErrorResumenPacientes(
        "No se pudieron cargar los contadores de los pacientes."
      );
    } finally {
      setCargandoResumenPacientes(false);
    }
  }

  function abrirExpedientePaciente(paciente) {
    setPacienteSeleccionadoModal(paciente);
    setMensaje("");
    setFormularioPaciente({
      nombre: paciente.nombre ?? "",
      documento: paciente.documento ?? "",
      edad: paciente.edad ?? "",
      genero: paciente.genero ?? "",
      contacto_emergencia_nombre:
        paciente.contacto_emergencia_nombre ?? "",
      contacto_emergencia_telefono:
        paciente.contacto_emergencia_telefono ?? "",
      contacto_emergencia_parentesco:
        paciente.contacto_emergencia_parentesco ?? "",
      alergias: paciente.alergias ?? "",
      enfermedades_previas:
        paciente.enfermedades_previas ?? "",
      medicamentos_habituales:
        paciente.medicamentos_habituales ?? "",
      grupo_sanguineo: paciente.grupo_sanguineo ?? ""
    });
    setEditandoPacienteMedico(false);
    setErrorEdicionPaciente("");
  }

  function cambiarCampoPaciente(campo, valor) {
    setFormularioPaciente((anterior) => ({
      ...anterior,
      [campo]: valor
    }));
  }

  function cerrarExpedientePaciente() {
    setPacienteSeleccionadoModal(null);
    setFormularioPaciente({});
    setEditandoPacienteMedico(false);
    setErrorEdicionPaciente("");
  }

  async function guardarExpedientePaciente(e) {
    e.preventDefault();

    if (!pacienteSeleccionadoModal?.id) {
      setErrorEdicionPaciente(
        "No se encontró el identificador del paciente."
      );
      return;
    }

    const edadTexto = String(formularioPaciente.edad).trim();
    const edadNumero = edadTexto === "" ? null : Number(edadTexto);

    if (
      edadNumero !== null &&
      (!Number.isInteger(edadNumero) ||
        edadNumero < 0 ||
        edadNumero > 120)
    ) {
      setErrorEdicionPaciente("Ingresa una edad válida.");
      return;
    }

    setGuardandoPacienteMedico(true);
    setErrorEdicionPaciente("");

    try {
      const datosActualizados = {
        nombre: formularioPaciente.nombre.trim(),
        documento: formularioPaciente.documento.trim(),
        edad: edadNumero,
        genero: formularioPaciente.genero,
        contacto_emergencia_nombre:
          formularioPaciente.contacto_emergencia_nombre.trim(),
        contacto_emergencia_telefono:
          formularioPaciente.contacto_emergencia_telefono.trim(),
        contacto_emergencia_parentesco:
          formularioPaciente.contacto_emergencia_parentesco.trim(),
        alergias: formularioPaciente.alergias.trim(),
        enfermedades_previas:
          formularioPaciente.enfermedades_previas.trim(),
        medicamentos_habituales:
          formularioPaciente.medicamentos_habituales.trim(),
        grupo_sanguineo:
          formularioPaciente.grupo_sanguineo.trim()
      };

      const { data, error } = await supabase.rpc(
        "actualizar_expediente_paciente_asignado",
        {
          p_paciente_id: pacienteSeleccionadoModal.id,
          p_datos: datosActualizados
        }
      );

      if (error) {
        console.error("Error guardando expediente:", error);
        throw error;
      }

      if (!data?.id) {
        throw new Error(
          "Supabase no confirmó la actualización del paciente."
        );
      }

      setListaPacientes((anterior) =>
        anterior.map((paciente) =>
          paciente.id === data.id
            ? { ...paciente, ...data }
            : paciente
        )
      );
      setPacienteSeleccionadoModal((anterior) => ({
        ...anterior,
        ...data
      }));
      setEditandoPacienteMedico(false);
      setMensaje("Información del paciente actualizada correctamente.");
    } catch (error) {
      console.error("Error actualizando expediente:", error);
      const detalleError =
        error instanceof Error ? error.message : String(error);
      setErrorEdicionPaciente(
        `No se pudieron guardar los cambios: ${detalleError}`
      );
    } finally {
      setGuardandoPacienteMedico(false);
    }
  }

  // Sección activa del portal del paciente
  const [seccionPaciente, setSeccionPaciente] = useState("inicio");

  // Estado del Calendario Dinámico
  const [fechaActual, setFechaActual] = useState(new Date());

  // Datos de Supabase
  const [citas, setCitas] = useState([]);
  const [medicamentos, setMedicamentos] = useState([]);
  const [reportes, setReportes] = useState([]);

  async function iniciarSesion(e) {
    e.preventDefault();
    setMensaje("");

    if (!correo.trim() || !cedulaId.trim()) {
      setMensaje("Por favor ingresa tu correo y tu Cédula / Tarjeta de Identidad.");
      return;
    }

    try {
      // 1. Autenticación con Supabase Auth
      const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
        email: correo.trim(),
        password: cedulaId.trim(),
      });

      if (authError || !authData.user) {
        setMensaje("Credenciales inválidas. Verifica tu correo y contraseña (Cédula/ID).");
        return;
      }

      // 2. Consultar el perfil en la tabla 'perfiles'
      const { data: perfilData, error: perfilError } = await supabase
        .from("perfiles")
        .select("*")
        .eq("id", authData.user.id)
        .single();

      if (perfilError || !perfilData || perfilData.estado !== "activo") {
        await supabase.auth.signOut();
        setMensaje("La cuenta no está activa o no se encontró el perfil.");
        return;
      }

      // 3. Asignar datos reales del usuario autenticado (médico o paciente)
      setUsuarioActivo({
        id: perfilData.id,
        nombre: perfilData.nombre || "Usuario",
        documento: perfilData.documento || "No registrado",
        correo: authData.user.email,
        rol: perfilData.rol,
        edad: perfilData.edad || 32,
        genero: perfilData.genero || "Femenino",
        contactoNombre: perfilData.contacto_emergencia_nombre || "",
        contactoTelefono: perfilData.contacto_emergencia_telefono || "",
        contactoParentesco: perfilData.contacto_emergencia_parentesco || "",
        alergias: perfilData.alergias || "No refiere",
        enfermedadesPrevias: perfilData.enfermedades_previas || "",
        medicamentosHabituales: perfilData.medicamentos_habituales || "",
        grupoSanguineo: perfilData.grupo_sanguineo || "O+"
      });

      // 4. Redireccionar automáticamente según el rol guardado en Supabase
      if (perfilData.rol === "especialista") {
        setPantalla("dashboard-especialista");
        setSeccionMedico("inicio");
        cargarResumenInicioMedico();
      } else if (perfilData.rol === "paciente") {
        setPantalla("dashboard-paciente");
        setSeccionPaciente("inicio");
        cargarDatosClinicos(perfilData.id);
        cargarSolicitudes(perfilData.id);
        cargarCitasPaciente(perfilData.id);
      } else {
        await supabase.auth.signOut();
        setMensaje("Tu usuario no tiene un rol válido asignado.");
      }
    } catch (err) {
      console.error(err);
      setMensaje("Error al conectar con la base de datos.");
    }
  }
  

  
  // GUARDADO EXCLUSIVO DEL CONTACTO DE EMERGENCIA (AUTORIZADO PARA EL PACIENTE)
  async function guardarContactoEmergencia(e) {
    e.preventDefault();
    setMensaje("");

    try {
      if (!usuarioActivo.id) {
        setMensaje("Error: No se encontró el ID del usuario activo.");
        return;
      }

      const { error } = await supabase
        .from("perfiles")
        .update({
          contacto_emergencia_nombre: tempPerfil.contactoNombre,
          contacto_emergencia_telefono: tempPerfil.contactoTelefono,
          contacto_emergencia_parentesco: tempPerfil.contactoParentesco
        })
        .eq("id", usuarioActivo.id);

      if (error) {
        console.error("Error de Supabase al actualizar:", error.message);
        setMensaje("Error en BD: " + error.message);
        return;
      }

      setUsuarioActivo({
        ...usuarioActivo,
        contactoNombre: tempPerfil.contactoNombre,
        contactoTelefono: tempPerfil.contactoTelefono,
        contactoParentesco: tempPerfil.contactoParentesco
      });
      setEditandoPerfil(false);
      setMensaje("¡Contacto de emergencia actualizado con éxito!");
    } catch (err) {
      console.error("Error inesperado al guardar:", err);
      setMensaje("Error de conexión al intentar guardar.");
    }
  }
  function iniciarEdicionPerfil() {
    setTempPerfil({
      contactoNombre: usuarioActivo.contactoNombre,
      contactoTelefono: usuarioActivo.contactoTelefono,
      contactoParentesco: usuarioActivo.contactoParentesco
    });
    setEditandoPerfil(true);
    setMensaje("");
  }
  async function cargarSolicitudes(pacienteId) {
    try {
      const { data } = await supabase
        .from("solicitudes_paciente")
        .select("*")
        .eq("paciente_id", pacienteId)
        .order("creado_en", { ascending: false });

      if (data) {
        setListaSolicitudes(data);
      }
    } catch (e) {
      console.log("Error al cargar solicitudes:", e);
    }
  }

  async function enviarSolicitud(e) {
    e.preventDefault();
    setMensaje("");

    if (!descSol.trim()) {
      setMensaje("Por favor describe brevemente tu solicitud.");
      return;
    }

    try {
      const { data, error } = await supabase
        .from("solicitudes_paciente")
        .insert({
          paciente_id: usuarioActivo.id,
          tipo_solicitud: tipoSol,
          descripcion: descSol.trim(),
          estado: "Pendiente"
        })
        .select()
        .single();

      if (error) {
        setMensaje("Error al enviar la solicitud: " + error.message);
        return;
      }

      setListaSolicitudes([data, ...listaSolicitudes]);
      setDescSol("");
      setMensaje("¡Solicitud enviada con éxito!");
      cargarSolicitudes(usuarioActivo.id);
    } catch (err) {
      console.error(err);
      setMensaje("Error de conexión al enviar la solicitud.");
    }
  }
  async function cerrarSesion() {
    await supabase.auth.signOut();
    setCorreo("");
    setCedulaId("");
    setMensaje("");
    setPantalla("login");
  }

 async function registrarReporte(e) {
    e.preventDefault();
    setMensaje("");

    // Determinar el síntoma final (de la lista o escrito manualmente si eligió "Otros")
    const sintomaFinal = sintomaSeleccionado === "Otros" 
      ? sintomaOtro.trim() 
      : sintomaSeleccionado;

    if (!sintomaFinal) {
      setMensaje("Por favor especifica el síntoma que estás presentando.");
      return;
    }

    try {
      const { data, error } = await supabase
        .from("reportes_sintomas")
        .insert({
          paciente_id: usuarioActivo.id,
          sintoma: sintomaFinal,
          duracion: duracion,
          intensidad: Number(intensidad) // Guarda el número exacto del 1 al 10
        })
        .select()
        .single();

      if (error) {
        console.error("Error al guardar reporte en Supabase:", error.message);
        setMensaje("No se pudo guardar el reporte: " + error.message);
        return;
      }

      const nuevo = {
        id: data.id.slice(0, 8),
        fecha: new Date(data.creado_en).toLocaleDateString("es-CO"),
        sintoma: `${data.sintoma} · Desde: ${data.duracion} · Intensidad: ${data.intensidad}/10`,
        estado: "Guardado"
      };

      setReportes([nuevo, ...reportes]);
      setSintomaOtro("");
      setSintomaSeleccionado(sintomasComunes[0]);
      setIntensidad(5);
      setMensaje("¡Reporte guardado en Supabase exitosamente!");
    } catch (err) {
      console.error("Error de conexión:", err);
      setMensaje("Error de conexión al registrar reporte.");
    }
  }

  // Lógica del Calendario
  const anioActual = fechaActual.getFullYear();
  const mesActualIndex = fechaActual.getMonth();
  const nombresMeses = [
    "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
    "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
  ];

  function cambiarMes(delta) {
    setFechaActual(new Date(anioActual, mesActualIndex + delta, 1));
  }

  const primerDiaDelMes = new Date(anioActual, mesActualIndex, 1).getDay();
  const totalDiasMes = new Date(anioActual, mesActualIndex + 1, 0).getDate();
  const ajusteInicio = primerDiaDelMes === 0 ? 6 : primerDiaDelMes - 1;

  return (
    <div className="app-container">
      {/* LOGIN UNIFICADO (PACIENTE Y EQUIPO MÉDICO) */}
      {pantalla === "login" && (
        <div className="login-screen-centered">
          <div className="login-card-box">
            <img className="login-logo-img" src="/keralty-seeklogo.png" alt="Keralty" />
            <h2>Radar Gástrico</h2>
            <p>Sistema de acompañamiento y seguimiento clínico · Keralty</p>
            <p>Ingresa tu correo y tu Cédula o Tarjeta de Identidad para acceder a tu portal.</p>
            
            <form onSubmit={iniciarSesion} className="login-form-box">
              <label>Correo electrónico</label>
              <input
                type="email"
                placeholder="correo@ejemplo.com"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
                required
              />

              <label>Cédula o Tarjeta de Identidad (Contraseña)</label>
              <input
                type="password"
                placeholder="Número de documento"
                value={cedulaId}
                onChange={(e) => setCedulaId(e.target.value)}
                required
              />

              {mensaje && <p className="error-msg">{mensaje}</p>}

              <button type="submit" className="primary-submit-btn">
                Iniciar sesión
              </button>
            </form>

          </div>
        </div>
      )}

      {/* 3. DASHBOARD DEL MÉDICO / ESPECIALISTA */}
      {pantalla === "dashboard-especialista" && (
        <div
          className={`patient-dashboard-layout patient-portal-layout doctor-portal-layout ${
            menuContraido ? "menu-contraido" : ""
          } ${menuMovilAbierto ? "menu-movil-abierto" : ""}`}
        >

          {/* BARRA LATERAL DEL ESPECIALISTA */}
          {menuMovilAbierto && (
            <button
              type="button"
              className="mobile-menu-backdrop"
              onClick={() => setMenuMovilAbierto(false)}
              aria-label="Cerrar menú"
            />
          )}
          <aside className="sidebar-nav">
            <button
              type="button"
              className="mobile-menu-close"
              onClick={() => setMenuMovilAbierto(false)}
              aria-label="Cerrar menú"
            >
              <X size={22} />
            </button>
            <button
              type="button"
              className="sidebar-toggle"
              onClick={() => setMenuContraido(!menuContraido)}
              title={menuContraido ? "Desplegar menú" : "Contraer menú"}
              aria-label={menuContraido ? "Desplegar menú" : "Contraer menú"}
            >
              {menuContraido ? "☰" : "‹"}
            </button>

            <div className="sidebar-brand">
              <img
                className="keralty-logo-sidebar"
                src="/keralty-seeklogo.png"
                alt="Keralty"
              />
            </div>

            <nav
              className="sidebar-menu"
              onClick={(e) => {
                if (e.target.closest("button")) {
                  setMenuMovilAbierto(false);
                }
              }}
            >

              {/* INICIO */}
              <button
                className={`sidebar-item ${
                  seccionMedico === "inicio" ? "active" : ""
                }`}
                onClick={() => setSeccionMedico("inicio")}
              >
                <House size={20} strokeWidth={2} />
                <span>Inicio</span>
              </button>

              {/* GESTIÓN DE CITAS */}
              <button
                className={`sidebar-item ${
                  seccionMedico === "citas" ? "active" : ""
                }`}
                onClick={() => {
                  setSeccionMedico("citas");
                  cargarDatosCitasMedico();
                }}
              >
                <CalendarDays size={20} strokeWidth={2} />
                <span>Gestión de citas</span>
              </button>

              {/* PACIENTES */}
              <button
                className={`sidebar-item ${
                  seccionMedico === "pacientes" ? "active" : ""
                }`}
                onClick={() => {
                  setSeccionMedico("pacientes");
                  setMensaje("");
                  cargarPacientesMedico();
                  cargarResumenPacientes();
                }}
              >
                <UsersRound size={20} strokeWidth={2} />
                <span>Pacientes</span>
              </button>

              {/* REPORTES */}
              <button
                className={`sidebar-item ${
                  seccionMedico === "reportes" ? "active" : ""
                }`}
                onClick={() => {
                  setSeccionMedico("reportes");
                  cargarPacientesMedico();
                  cargarReportesMedico();
                }}
              >
                <ChartNoAxesColumnIncreasing
                  size={20}
                  strokeWidth={2}
                />
                <span>Reportes de síntomas</span>
              </button>

              {/* SOLICITUDES ADMINISTRATIVAS */}
              <button
                className={`sidebar-item ${
                  seccionMedico === "solicitudes" ? "active" : ""
                }`}
                onClick={() => {
                  setSeccionMedico("solicitudes");
                  cargarPacientesMedico();
                  cargarSolicitudesMedico();
                }}
              >
                <ClipboardList size={20} strokeWidth={2} />
                <span>Solicitudes administrativas</span>
              </button>

              {/* CONTACTOS Y SOPORTE */}
              <button
                className={`sidebar-item ${
                  seccionMedico === "soporte" ? "active" : ""
                }`}
                onClick={() => setSeccionMedico("soporte")}
              >
                <Headset size={20} strokeWidth={2} />
                <span>Contactos y Soporte</span>
              </button>

            </nav>

            {/* CERRAR SESIÓN */}
            <button
              className="sidebar-logout"
              onClick={cerrarSesion}
            >
              <LogOut size={20} strokeWidth={2} />
              <span>Cerrar sesión</span>
            </button>

          </aside>

          <main className="main-dashboard-area">
            {/* BARRA SUPERIOR DEL ESPECIALISTA */}
            <header className="topbar-dashboard">
              <button
                type="button"
                className="mobile-menu-trigger"
                onClick={() => setMenuMovilAbierto(true)}
                aria-label="Abrir menú de navegación"
              >
                <Menu size={23} />
              </button>
              <div className="topbar-left-cluster">
                <div className="topbar-brand-static">
                  <span className="topbar-brand-title">
                    Radar Gástrico
                  </span>

                  <span className="topbar-brand-subtitle">
                    Seguimiento y acompañamiento
                  </span>
                </div>
              </div>

              <div className="doctor-portal-label">
                <ShieldCheck size={19} strokeWidth={2} />
                <span>Portal del especialista</span>
              </div>
            </header>



            {seccionMedico === "citas" && (() => {
  // Cálculos dinámicos para las tarjetas superiores
  const totalProgramadas = listaCitasMedicas.filter(
    c => c.estado === "aprovado" || c.estado === "sin aprovar"
  ).length;
  const totalSinAprobar = listaCitasMedicas.filter(c => c.estado === "sin aprovar").length;
  const totalAprobadas = listaCitasMedicas.filter(c => c.estado === "aprovado").length;

  // Filtrado combinado (Pestaña + Buscador + Selectores)
  const citasFiltradas = listaCitasMedicas.filter((c) => {
    const nombrePac = (c.paciente?.nombre || "").toLowerCase();
    const cod = (c.codigo || "").toLowerCase();
    const tipo = (c.titulo || "").toLowerCase();
    const q = busquedaCita.toLowerCase();

    const coincideTexto = nombrePac.includes(q) || cod.includes(q) || tipo.includes(q);
    const coincideTipo = filtroTipoCita === "Todos" || c.titulo === filtroTipoCita;
    const coincideEstado = filtroEstadoCita === "Todos" || c.estado === filtroEstadoCita;

    let coincideTab = true;
    if (tabCitas === "programadas") {
      coincideTab = c.estado === "aprovado" || c.estado === "sin aprovar";
    }
    if (tabCitas === "sin_aprobar") {
      coincideTab = c.estado === "sin aprovar";
    }
    if (tabCitas === "historial") {
      coincideTab = c.estado === "no aprovado";
    }

    return coincideTexto && coincideTipo && coincideEstado && coincideTab;
  });

  const claseEstado = (estado) => {
    if (estado === "aprovado") return "confirmada";
    if (estado === "sin aprovar") return "pendiente";
    return "cancelada";
  };

  return (
    <div className="citas-admin-wrapper">
      {/* BANNER SUPERIOR - GESTIÓN DE CITAS */}
      <div className="citas-hero-banner citas-hero-redesign">
        <div
          className="citas-hero-wave"
          aria-hidden="true"
        ></div>

        <div className="citas-hero-left">
          <div className="citas-hero-icon">
            <CalendarDays size={34} strokeWidth={2} />
          </div>

          <div className="citas-hero-text">
            <h1>Gestión de Citas</h1>
            <p>
              Administra, asigna y aprueba las citas de tus pacientes.
            </p>
          </div>
        </div>

        <img
          src="/citas-medic.png"
          alt=""
          className="citas-hero-image"
          aria-hidden="true"
        />
      </div>

      {/* CONTADORES DE GESTIÓN DE CITAS */}
      <div className="citas-kpi-grid">
        {/* CITAS PROGRAMADAS */}
        <div className="kpi-card kpi-blue">
          <div className="kpi-icon-circle blue">
            <CalendarDays size={29} strokeWidth={2} />
          </div>

          <div className="kpi-content">
            <span className="kpi-number">
              {totalProgramadas}
            </span>
            <span className="kpi-label">
              Citas programadas
            </span>
          </div>
        </div>

        {/* SIN APROBAR */}
        <div className="kpi-card kpi-amber">
          <div className="kpi-icon-circle amber">
            <Clock3 size={29} strokeWidth={2} />
          </div>

          <div className="kpi-content">
            <span className="kpi-number">
              {totalSinAprobar}
            </span>
            <span className="kpi-label">
              Sin aprobar
            </span>
          </div>
        </div>

        {/* APROBADAS */}
        <div className="kpi-card kpi-green">
          <div className="kpi-icon-circle green">
            <Check size={30} strokeWidth={2.8} />
          </div>

          <div className="kpi-content">
            <span className="kpi-number">
              {totalAprobadas}
            </span>
            <span className="kpi-label">
              Aprobadas
            </span>
          </div>
        </div>
      </div>

      {mensaje && <p className="success-msg" style={{ marginBottom: "16px" }}>{mensaje}</p>}

      {/* CONTENIDO PRINCIPAL: TABLA A LA IZQUIERDA + FORMULARIO A LA DERECHA */}
      <div className="citas-main-layout">
        {/* COLUMNA IZQUIERDA */}
        <div className="citas-table-card">
          {/* Pestañas */}
          <div className="citas-tabs-bar">
            <button
              type="button"
              className={`cita-tab-btn ${tabCitas === "programadas" ? "active" : ""}`}
              onClick={() => setTabCitas("programadas")}
            >
              <CalendarDays size={18} />
              <span>Citas programadas</span>
            </button>
            <button
              type="button"
              className={`cita-tab-btn ${tabCitas === "sin_aprobar" ? "active" : ""}`}
              onClick={() => setTabCitas("sin_aprobar")}
            >
              <Clock3 size={18} />
              <span>Sin aprobar</span>
              <span className="tab-pill-count">
                {totalSinAprobar}
              </span>
            </button>
            <button
              type="button"
              className={`cita-tab-btn ${tabCitas === "historial" ? "active" : ""}`}
              onClick={() => setTabCitas("historial")}
            >
              <Check size={18} />
              <span>Historial (no aprobado)</span>
            </button>
          </div>

          {/* Barra de búsqueda y filtros */}
          <div className="citas-filters-bar">
            <input
              type="text"
              className="citas-search-input"
              placeholder="🔍 Buscar por paciente, código o tipo de cita..."
              value={busquedaCita}
              onChange={(e) => setBusquedaCita(e.target.value)}
            />
            <select
              className="citas-filter-select"
              value={filtroTipoCita}
              onChange={(e) => setFiltroTipoCita(e.target.value)}
            >
              <option value="Todos">Tipo: Todos</option>
              {tiposCitaComunes.map((t, i) => (
                <option key={i} value={t}>{t}</option>
              ))}
            </select>
            <select
              className="citas-filter-select"
              value={filtroEstadoCita}
              onChange={(e) => setFiltroEstadoCita(e.target.value)}
            >
              <option value="Todos">Estado: Todos</option>
              <option value="sin aprovar">Sin aprobar</option>
              <option value="aprovado">Aprobado</option>
              <option value="no aprovado">No aprobado</option>
            </select>
          </div>

          {/* Tabla de citas */}
          <div className="table-responsive">
            <table className="citas-modern-table">
              <thead>
                <tr>
                  <th>Paciente</th>
                  <th>Código</th>
                  <th>Fecha y hora</th>
                  <th>Tipo de cita</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {citasFiltradas.length === 0 ? (
                  <tr>
                    <td colSpan="6" style={{ textAlign: "center", padding: "24px", color: "#64748b" }}>
                      No se encontraron citas con los filtros seleccionados.
                    </td>
                  </tr>
                ) : (
                  citasFiltradas.map((cita) => {
                    const fechaFormateada = new Date(cita.fecha_hora).toLocaleString("es-CO", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit"
                    });

                    return (
                      <tr key={cita.id}>
                        <td className="td-paciente">
                          <span className="avatar-mini">
                            <UserRound size={17} strokeWidth={2} />
                          </span>
                          <strong>{cita.paciente?.nombre || "Paciente"}</strong>
                        </td>
                        <td className="td-codigo">{cita.codigo || cita.id.slice(0, 8).toUpperCase()}</td>
                        <td>📅 {fechaFormateada}</td>
                        <td>{cita.titulo}</td>
                        <td>
                          <span className={`estado-pill ${claseEstado(cita.estado)}`}>
                            {cita.estado === "aprovado"
                              ? "Aprobado"
                              : cita.estado === "sin aprovar"
                                ? "Sin aprobar"
                                : cita.estado === "no aprovado"
                                  ? "No aprobado"
                                  : cita.estado}
                          </span>
                        </td>
                        <td>
                          <div className="acciones-btn-group">
                            {cita.estado === "sin aprovar" && (
                              <>
                                <button
                                  type="button"
                                  className="btn-accion aprobar"
                                  title="Marcar como aprobado"
                                  onClick={() => actualizarEstadoCita(cita.id, "aprovado")}
                                >
                                  ✔
                                </button>
                                <button
                                  type="button"
                                  className="btn-accion rechazar"
                                  title="Marcar como no aprobado"
                                  onClick={() => actualizarEstadoCita(cita.id, "no aprovado")}
                                >
                                  ✖
                                </button>
                              </>
                            )}
                            <button
                              type="button"
                              className="btn-accion ver"
                              title="Ver detalles"
                              onClick={() => setCitaDetalleModal(cita)}
                            >
                              <Eye size={18} strokeWidth={2} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* COLUMNA DERECHA: FORMULARIO ASIGNAR NUEVA CITA */}
        <div className="citas-assign-card">
          <h3>
            <span className="plus-circle">
              <Plus size={21} strokeWidth={2.5} />
            </span>
            Asignar nueva cita
          </h3>
          <form onSubmit={asignarNuevaCita} className="assign-form">
            <div className="assign-field">
              <label>Paciente <span className="req">*</span></label>
              <select
                value={nuevaCitaPaciente}
                onChange={(e) => setNuevaCitaPaciente(e.target.value)}
                required
              >
                <option value="">Selecciona un paciente...</option>
                {listaPacientes.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.nombre} {p.documento ? `(${p.documento})` : ""}
                  </option>
                ))}
              </select>
            </div>

            <div className="assign-field">
              <label>Especialista <span className="req">*</span></label>
              <select
                value={nuevaCitaEspecialista}
                onChange={(e) => setNuevaCitaEspecialista(e.target.value)}
                required
              >
                <option value="">Selecciona un especialista...</option>
                {listaEspecialistas.map((esp) => (
                  <option key={esp.id} value={esp.id}>
                    {esp.nombre}
                  </option>
                ))}
              </select>
            </div>

            <div className="assign-field">
              <label>Fecha y hora <span className="req">*</span></label>
              <input
                type="datetime-local"
                value={nuevaCitaFechaHora}
                onChange={(e) => setNuevaCitaFechaHora(e.target.value)}
                required
              />
            </div>

            <div className="assign-field">
              <label>Tipo de cita <span className="req">*</span></label>
              <select
                value={nuevaCitaTipo}
                onChange={(e) => setNuevaCitaTipo(e.target.value)}
                required
              >
                {tiposCitaComunes.map((tipo, idx) => (
                  <option key={idx} value={tipo}>{tipo}</option>
                ))}
              </select>
            </div>

            <button type="submit" className="btn-asignar-submit">
              <CalendarDays size={19} strokeWidth={2} />
              <Plus size={16} strokeWidth={2.5} />
              <span>Asignar cita</span>
            </button>
          </form>
        </div>
      </div>

      {/* MODAL DETALLE DE CITA */}
            {citaDetalleModal && (
              <div className="modal-overlay" onClick={() => setCitaDetalleModal(null)}>
                <div className="modal-content-card" onClick={(e) => e.stopPropagation()} style={{ maxWidth: "460px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                    <h3 style={{ margin: 0, color: "#1e3a8a" }}>Detalle de Cita ({citaDetalleModal.codigo || "Sin código"})</h3>
                    <button onClick={() => setCitaDetalleModal(null)} style={{ background: "none", border: "none", fontSize: "1.2rem", cursor: "pointer" }}>✖</button>
                  </div>
                  <p><strong>Paciente:</strong> {citaDetalleModal.paciente?.nombre || usuarioActivo.nombre}</p>
                  <p><strong>Motivo:</strong> {citaDetalleModal.titulo}</p>
                  <p><strong>Fecha y Hora:</strong> {new Date(citaDetalleModal.fecha_hora).toLocaleString("es-CO")}</p>
                  <p><strong>Estado:</strong> {citaDetalleModal.estado}</p>
                  <p><strong>Observaciones:</strong> {citaDetalleModal.notas || "Sin observaciones adicionales."}</p>
                  <div style={{ marginTop: "20px", textAlign: "right" }}>
                    <button className="primary-submit-btn" onClick={() => setCitaDetalleModal(null)}>Cerrar</button>
                  </div>
                </div>
              </div>
            )}
    </div>
  );
})()}
{seccionMedico === "inicio" && (() => {
  const ahora = new Date();
  const hace7Dias = new Date(ahora);
  hace7Dias.setDate(ahora.getDate() - 7);

  const reportesUltimos7Dias = listaReportesMedico.filter((r) => {
    const f = r.creado_en ? new Date(r.creado_en) : null;
    return f && !Number.isNaN(f.getTime()) ? f >= hace7Dias : true;
  });

  const baseSeveridad = reportesUltimos7Dias.length > 0 ? reportesUltimos7Dias : listaReportesMedico;
  const totalSeveridad = baseSeveridad.length;

  const severosCount = baseSeveridad.filter((r) => Number(r.intensidad) >= 7).length;
  const moderadosCount = baseSeveridad.filter((r) => {
    const val = Number(r.intensidad) || 0;
    return val >= 4 && val < 7;
  }).length;
  const levesCount = baseSeveridad.filter((r) => (Number(r.intensidad) || 0) < 4).length;

  const pctSeveros = totalSeveridad > 0 ? Math.round((severosCount / totalSeveridad) * 100) : 0;
  const pctModerados = totalSeveridad > 0 ? Math.round((moderadosCount / totalSeveridad) * 100) : 0;
  const pctLeves =
    totalSeveridad > 0 ? Math.max(0, 100 - pctSeveros - pctModerados) : 0;

  const totalSolicitudesInicio = listaSolicitudesMedico.length;
  const resueltasSolicitudesInicio = listaSolicitudesMedico.filter(
    (s) =>
      String(s.estado || "").toLowerCase() === "resuelta" ||
      String(s.estado || "").toLowerCase() === "resuelto"
  ).length;
  const pendientesSolicitudesInicio = totalSolicitudesInicio - resueltasSolicitudesInicio;

  const proximasCitasLista = [...listaCitasMedicas]
    .sort((a, b) => new Date(a.fecha_hora || 0) - new Date(b.fecha_hora || 0))
    .slice(0, 3);

  const formatearFechaHoraCita = (raw) => {
    if (!raw) return "Por programar";
    const d = new Date(raw);
    if (Number.isNaN(d.getTime())) return String(raw);
    return d.toLocaleString("es-CO", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: true
    });
  };

  // Cálculo del anillo SVG con circunferencia 2 * pi * 54 ≈ 339.292
  const radio = 54;
  const circunferencia = 2 * Math.PI * radio;
  const lenLeves = totalSeveridad > 0 ? (levesCount / totalSeveridad) * circunferencia : 0;
  const lenModerados =
    totalSeveridad > 0 ? (moderadosCount / totalSeveridad) * circunferencia : 0;
  const lenSeveros = totalSeveridad > 0 ? (severosCount / totalSeveridad) * circunferencia : 0;

  return (
    <div className="inicio-medico-wrapper">
      {/* BANNER INICIO - PERSONAL MÉDICO */}
      <div className="inicio-medico-banner">
        {/* Ondas decorativas */}
        <div className="inicio-medico-wave"></div>

        {/* Parte izquierda */}
        <div className="inicio-medico-banner-content">
          <div className="inicio-medico-banner-icon">
            <House size={32} strokeWidth={2} />
          </div>

          <div className="inicio-medico-banner-text">
            <h2>Inicio – Resumen general</h2>
            <p>
              Visualiza los indicadores clave y realiza
              acciones rápidas de seguimiento.
            </p>
          </div>
        </div>

        {/* Ilustración personalizada */}
        <img
          src="/ini-med.png"
          alt=""
          className="inicio-medico-banner-image"
        />
      </div>

      {mensaje && <p className="success-msg" style={{ margin: 0 }}>{mensaje}</p>}

      {/* Grid principal: 2 columnas (Izquierda indicadores + Próximas citas | Derecha Asignar medicamento) */}
      <div className="inicio-main-grid">
        <div className="inicio-left-column">
          {/* Fila media: Severidad + Solicitudes administrativas */}
          <div className="inicio-mid-cards">
            <div className="inicio-card-box">
              <div className="inicio-card-header">
                <span className="inicio-section-icon">
                  <ChartNoAxesColumnIncreasing size={22} strokeWidth={2} />
                </span>
                <h3>Reportes por nivel de severidad</h3>
              </div>

              <div className="severidad-donut-layout">
                <div className="severidad-donut-wrap">
                  <svg width="136" height="136" viewBox="0 0 136 136">
                    <circle
                      cx="68"
                      cy="68"
                      r={radio}
                      fill="none"
                      stroke="#e2e8f0"
                      strokeWidth="16"
                    />
                    {totalSeveridad > 0 && (
                      <>
                        <circle
                          cx="68"
                          cy="68"
                          r={radio}
                          fill="none"
                          stroke="#22c55e"
                          strokeWidth="16"
                          strokeDasharray={`${lenLeves} ${circunferencia}`}
                          strokeDashoffset={0}
                          transform="rotate(-90 68 68)"
                        />
                        <circle
                          cx="68"
                          cy="68"
                          r={radio}
                          fill="none"
                          stroke="#f59e0b"
                          strokeWidth="16"
                          strokeDasharray={`${lenModerados} ${circunferencia}`}
                          strokeDashoffset={-lenLeves}
                          transform="rotate(-90 68 68)"
                        />
                        <circle
                          cx="68"
                          cy="68"
                          r={radio}
                          fill="none"
                          stroke="#ef4444"
                          strokeWidth="16"
                          strokeDasharray={`${lenSeveros} ${circunferencia}`}
                          strokeDashoffset={-(lenLeves + lenModerados)}
                          transform="rotate(-90 68 68)"
                        />
                      </>
                    )}
                  </svg>
                  <div className="severidad-donut-center">
                    <strong>{totalSeveridad}</strong>
                    <span>Reportes</span>
                  </div>
                </div>

                <div className="severidad-legend-list">
                  <div className="severidad-legend-item">
                    <span className="legend-left">
                      <span className="dot-severo" /> Severos
                    </span>
                    <span className="legend-right">
                      <strong>{severosCount}</strong> ({pctSeveros} %)
                    </span>
                  </div>
                  <div className="severidad-legend-item">
                    <span className="legend-left">
                      <span className="dot-moderado" /> Moderados
                    </span>
                    <span className="legend-right">
                      <strong>{moderadosCount}</strong> ({pctModerados} %)
                    </span>
                  </div>
                  <div className="severidad-legend-item">
                    <span className="legend-left">
                      <span className="dot-leve" /> Leves
                    </span>
                    <span className="legend-right">
                      <strong>{levesCount}</strong> ({pctLeves} %)
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="inicio-card-box">
              <div className="inicio-card-header">
                <span className="inicio-section-icon">
                  <FileText size={22} strokeWidth={2} />
                </span>
                <h3>Solicitudes administrativas</h3>
              </div>

              <div className="inicio-sol-summary-grid">
                <div className="inicio-sol-total-box">
                  <div className="inicio-sol-total-num">{totalSolicitudesInicio}</div>
                  <div className="inicio-sol-total-lbl">Solicitudes totales</div>
                </div>

                <div className="inicio-sol-side-stack">
                  <div className="inicio-sol-mini-box pendiente">
                    <Hourglass size={18} color="#D69B13" />
                    <div>
                      <strong>{pendientesSolicitudesInicio}</strong> Pendientes
                    </div>
                  </div>
                  <div className="inicio-sol-mini-box resuelta">
                    <Check size={18} color="#16A34A" />
                    <div>
                      <strong>{resueltasSolicitudesInicio}</strong> Resueltas
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Fila inferior: Próximas citas */}
          <div className="inicio-card-box">
            <div className="inicio-citas-header">
              <div className="inicio-card-header" style={{ marginBottom: 0 }}>
                <span className="inicio-section-icon">
                  <CalendarDays size={22} strokeWidth={2} />
                </span>
                <h3>Próximas citas</h3>
              </div>

              <button
                type="button"
                className="ver-agenda-btn"
                onClick={() => {
                  setSeccionMedico("citas");
                  cargarDatosCitasMedico();
                }}
              >
                Ver agenda completa ›
              </button>
            </div>

            <div className="inicio-citas-table-wrap">
              <table className="inicio-citas-table">
                <thead>
                  <tr>
                    <th>Paciente</th>
                    <th>Fecha y hora</th>
                    <th>Tipo de cita</th>
                  </tr>
                </thead>
                <tbody>
                  {proximasCitasLista.length === 0 ? (
                    <tr>
                      <td colSpan={3} className="inicio-empty-row">
                        No hay citas registradas por el momento.
                      </td>
                    </tr>
                  ) : (
                    proximasCitasLista.map((cita) => (
                      <tr key={cita.id}>
                        <td>
                          <div className="inicio-cita-pac-cell">
                            <span className="inicio-cita-avatar">👤</span>
                            <span>{cita.paciente?.nombre || "Paciente"}</span>
                          </div>
                        </td>
                        <td>
                          <span className="inicio-cita-fecha">
                            📅 {formatearFechaHoraCita(cita.fecha_hora)}
                          </span>
                        </td>
                        <td>
                          <span className="inicio-cita-pill">
                            {cita.titulo || cita.tipo || "Control clínico"}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Columna derecha: Asignar medicamento -> prescripciones_medicas */}
        <div className="inicio-card-box asignar-med-card">
          <div className="asignar-med-header">
            <span className="asignar-med-pill-icon">
              <Pill size={23} strokeWidth={2} />
            </span>
            <div>
              <h3>Asignar medicamento</h3>
              <p>Registra un nuevo tratamiento para un paciente.</p>
            </div>
          </div>

          <form onSubmit={asignarMedicamentoPrescripcion} className="asignar-med-form">
            <div className="asignar-med-field">
              <label>
                Paciente <span className="req-asterisk">*</span>
              </label>
              <select
                value={prescPacienteId}
                onChange={(e) => setPrescPacienteId(e.target.value)}
                required
              >
                <option value="">Selecciona un paciente...</option>
                {listaPacientes.map((pac) => (
                  <option key={pac.id} value={pac.id}>
                    {pac.nombre}
                  </option>
                ))}
              </select>
            </div>

            <div className="asignar-med-field">
              <label>
                Nombre del medicamento <span className="req-asterisk">*</span>
              </label>
              <input
                type="text"
                placeholder="Ej. Omeprazol"
                value={prescMedicamento}
                onChange={(e) => setPrescMedicamento(e.target.value)}
                required
              />
            </div>

            <div className="asignar-med-field">
              <label>
                Frecuencia <span className="req-asterisk">*</span>
              </label>
              <select
                value={prescFrecuencia}
                onChange={(e) => setPrescFrecuencia(e.target.value)}
                required
              >
                {frecuenciasMedicamento.map((freq) => (
                  <option key={freq} value={freq}>
                    {freq}
                  </option>
                ))}
              </select>
            </div>

            <div className="asignar-med-dates-row">
              <div className="asignar-med-field">
                <label>
                  Fecha de inicio <span className="req-asterisk">*</span>
                </label>
                <input
                  type="date"
                  value={prescFechaInicio}
                  onChange={(e) => setPrescFechaInicio(e.target.value)}
                  required
                />
              </div>

              <div className="asignar-med-field">
                <label>
                  Fecha de fin <span className="req-asterisk">*</span>
                </label>
                <input
                  type="date"
                  value={prescFechaFin}
                  onChange={(e) => setPrescFechaFin(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="asignar-med-field">
              <label>
                Estado <span className="req-asterisk">*</span>
              </label>
              <select
                value={prescEstado}
                onChange={(e) => setPrescEstado(e.target.value)}
                required
              >
                <option value="Activo">Activo</option>
                <option value="Suspendido">Suspendido</option>
                <option value="Finalizado">Finalizado</option>
              </select>
            </div>

            <button
              type="submit"
              className="asignar-med-submit-btn"
              disabled={guardandoPrescripcion}
            >
              <CirclePlus size={18} strokeWidth={2} />{" "}
              {guardandoPrescripcion ? "Asignando..." : "Asignar medicamento"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
})()}
{seccionMedico === "solicitudes" && (() => {
  const esResuelta = (s) =>
    Boolean(s.resuelta) ||
    String(s.estado || "").toLowerCase() === "resuelta" ||
    String(s.estado || "").toLowerCase() === "resuelto";

  const totalSolicitudes = listaSolicitudesMedico.length;
  const totalResueltas = listaSolicitudesMedico.filter(esResuelta).length;
  const totalPendientes = totalSolicitudes - totalResueltas;

  const ahora = new Date();
  const inicioHoy = new Date(ahora.getFullYear(), ahora.getMonth(), ahora.getDate());
  const inicioHace7Dias = new Date(inicioHoy);
  inicioHace7Dias.setDate(inicioHoy.getDate() - 7);
  const inicioMes = new Date(ahora.getFullYear(), ahora.getMonth(), 1);

  const solicitudesFiltradas = listaSolicitudesMedico.filter((sol) => {
    const nombrePac = (sol.paciente?.nombre || "").toLowerCase();
    const tipoTxt = (sol.tipo_solicitud || "").toLowerCase();
    const descTxt = (sol.descripcion || "").toLowerCase();
    const q = busquedaSolicitud.trim().toLowerCase();

    const coincideTexto =
      !q || nombrePac.includes(q) || tipoTxt.includes(q) || descTxt.includes(q);

    const resueltaFlag = esResuelta(sol);
    const coincideEstado =
      filtroEstadoSolicitud === "todos" ||
      (filtroEstadoSolicitud === "pendiente" && !resueltaFlag) ||
      (filtroEstadoSolicitud === "resuelta" && resueltaFlag);

    const fechaObj = sol.creado_en ? new Date(sol.creado_en) : null;
    let coincideFecha = true;
    if (filtroFechaSolicitud !== "todas" && fechaObj && !Number.isNaN(fechaObj.getTime())) {
      if (filtroFechaSolicitud === "hoy") {
        coincideFecha = fechaObj >= inicioHoy;
      } else if (filtroFechaSolicitud === "7dias") {
        coincideFecha = fechaObj >= inicioHace7Dias;
      } else if (filtroFechaSolicitud === "mes") {
        coincideFecha = fechaObj >= inicioMes;
      }
    }

    return coincideTexto && coincideEstado && coincideFecha;
  });

  const porPagina = 6;
  const totalPaginas = Math.max(1, Math.ceil(solicitudesFiltradas.length / porPagina));
  const paginaSegura = Math.min(paginaSolicitud, totalPaginas);
  const inicioIdx = (paginaSegura - 1) * porPagina;
  const solicitudesPagina = solicitudesFiltradas.slice(inicioIdx, inicioIdx + porPagina);

  const primerIdxVisible = solicitudesFiltradas.length === 0 ? 0 : inicioIdx + 1;
  const ultimoIdxVisible = Math.min(inicioIdx + solicitudesPagina.length, solicitudesFiltradas.length);
  const detalleResuelto = solicitudSeleccionada ? esResuelta(solicitudSeleccionada) : false;

  const formatearFechaCorta = (raw) => {
    if (!raw) return "Sin fecha";
    const d = new Date(raw);
    if (Number.isNaN(d.getTime())) return String(raw);
    return d.toLocaleString("es-CO", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  return (
    <div className="solicitudes-medico-wrapper">
      {/* BANNER SUPERIOR */}
      <div className="solicitudes-banner">
        <div className="solicitudes-banner-icon">
          <ClipboardList size={30} strokeWidth={2} />
        </div>
        <div className="solicitudes-banner-text">
          <h2>Solicitudes administrativas</h2>
          <p>
            Revisa y gestiona las solicitudes realizadas
            por los pacientes.
          </p>
        </div>
      </div>

      {/* TARJETAS DE ESTADÍSTICAS */}
      <div className="solicitudes-kpi-grid">
        {/* TOTALES */}
        <div className="solicitudes-kpi-card total">
          <div className="solicitudes-kpi-icon">
            <img src="/solicitudes-icono-totales.png" alt="" />
          </div>
          <div className="solicitudes-kpi-content">
            <div className="solicitudes-kpi-number">
              {totalSolicitudes}
            </div>
            <div className="solicitudes-kpi-label">
              Solicitudes totales
            </div>
          </div>
        </div>

        {/* PENDIENTES */}
        <div className="solicitudes-kpi-card pendiente">
          <div className="solicitudes-kpi-icon">
            <img src="/solicitudes-icono-pendientes.png" alt="" />
          </div>
          <div className="solicitudes-kpi-content">
            <div className="solicitudes-kpi-number">
              {totalPendientes}
            </div>
            <div className="solicitudes-kpi-label">
              Pendientes
            </div>
          </div>
        </div>

        {/* RESUELTAS */}
        <div className="solicitudes-kpi-card resuelta">
          <div className="solicitudes-kpi-icon">
            <img src="/solicitudes-icono-resueltas.png" alt="" />
          </div>
          <div className="solicitudes-kpi-content">
            <div className="solicitudes-kpi-number">
              {totalResueltas}
            </div>
            <div className="solicitudes-kpi-label">
              Resueltas
            </div>
          </div>
        </div>
      </div>

      {mensaje && <p className="success-msg" style={{ margin: 0 }}>{mensaje}</p>}

      <div className="solicitudes-split-layout">
        <div className="solicitudes-table-card">
          <div className="solicitudes-filters-bar">
            <div className="solicitudes-search-box">
              <Search size={20} strokeWidth={2.2} />
              <input
                type="text"
                placeholder="Buscar por paciente o asunto..."
                value={busquedaSolicitud}
                onChange={(e) => {
                  setBusquedaSolicitud(e.target.value);
                  setPaginaSolicitud(1);
                }}
              />
            </div>

            <select
              className="solicitudes-select"
              value={filtroFechaSolicitud}
              onChange={(e) => {
                setFiltroFechaSolicitud(e.target.value);
                setPaginaSolicitud(1);
              }}
            >
              <option value="todas">Fecha: Todas</option>
              <option value="hoy">Hoy</option>
              <option value="7dias">Últimos 7 días</option>
              <option value="mes">Este mes</option>
            </select>

            <select
              className="solicitudes-select"
              value={filtroEstadoSolicitud}
              onChange={(e) => {
                setFiltroEstadoSolicitud(e.target.value);
                setPaginaSolicitud(1);
              }}
            >
              <option value="todos">Estado: Todos</option>
              <option value="pendiente">Pendiente</option>
              <option value="resuelta">Resuelta</option>
            </select>
          </div>

          <div className="solicitudes-table-responsive">
            <table className="solicitudes-table">
              <thead>
                <tr>
                  <th>Paciente</th>
                  <th>Tipo de solicitud</th>
                  <th>Fecha</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                {solicitudesPagina.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="solicitudes-empty-cell">
                      No hay solicitudes que coincidan con los filtros seleccionados.
                    </td>
                  </tr>
                ) : (
                  solicitudesPagina.map((sol) => {
                    const seleccionada = solicitudSeleccionada?.id === sol.id;
                    const resueltaRow = esResuelta(sol);
                    const nombreRow = sol.paciente?.nombre || "Paciente";

                    return (
                      <tr
                        key={sol.id}
                        onClick={() => setSolicitudSeleccionada(sol)}
                        className={`solicitud-tr ${seleccionada ? "selected" : ""}`}
                      >
                        <td>
                          <div className="solicitud-paciente-cell">
                            <span className="solicitud-mini-avatar">
                              <UserRound size={18} strokeWidth={2.1} />
                            </span>
                            <span>{nombreRow}</span>
                          </div>
                        </td>
                        <td>{sol.tipo_solicitud || "Solicitud"}</td>
                        <td>
                          <div className="solicitud-fecha-cell">
                            <CalendarDays size={17} strokeWidth={2} />
                            <span>{formatearFechaCorta(sol.creado_en)}</span>
                          </div>
                        </td>
                        <td>
                          <span className={`solicitud-badge ${resueltaRow ? "resuelta" : "pendiente"}`}>
                            {resueltaRow ? "Resuelta" : "Pendiente"}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          <div className="solicitudes-pagination">
            <span className="solicitudes-count-text">
              {primerIdxVisible} – {ultimoIdxVisible} de {solicitudesFiltradas.length} solicitudes
            </span>

            <div className="solicitudes-page-buttons">
              <button
                type="button"
                className="solicitudes-page-btn"
                disabled={paginaSegura <= 1}
                onClick={() => setPaginaSolicitud((p) => Math.max(1, p - 1))}
              >
                ‹
              </button>

              {Array.from({ length: totalPaginas }, (_, idx) => idx + 1).map((num) => (
                <button
                  key={num}
                  type="button"
                  className={`solicitudes-page-btn ${paginaSegura === num ? "active" : ""}`}
                  onClick={() => setPaginaSolicitud(num)}
                >
                  {num}
                </button>
              ))}

              <button
                type="button"
                className="solicitudes-page-btn"
                disabled={paginaSegura >= totalPaginas}
                onClick={() => setPaginaSolicitud((p) => Math.min(totalPaginas, p + 1))}
              >
                ›
              </button>
            </div>
          </div>
        </div>

        <div className="solicitudes-detail-card">
          {!solicitudSeleccionada ? (
            <p className="solicitudes-empty-detail">
              Selecciona una solicitud de la lista para ver su detalle.
            </p>
          ) : (
            <>
              <div className="solicitudes-detail-header">
                <div className="solicitudes-detail-title">
                  <span className="solicitudes-detail-title-icon">
                    <ClipboardList size={22} strokeWidth={2} />
                  </span>
                  <h3>Detalle de la solicitud</h3>
                </div>
              </div>

              <div className="solicitudes-detail-patient-box">
                <div className="solicitudes-detail-patient-left">
                  <div className="solicitudes-detail-avatar">
                    <UserRound size={23} strokeWidth={2} />
                  </div>
                  <div>
                    <div className="solicitudes-detail-name">
                      {solicitudSeleccionada.paciente?.nombre || "Paciente"}
                    </div>
                    <div className="solicitudes-detail-id">
                      ID: {solicitudSeleccionada.id?.slice(0, 8).toUpperCase()}
                    </div>
                  </div>
                </div>

                <span className={`solicitud-badge ${detalleResuelto ? "resuelta" : "pendiente"}`}>
                  {detalleResuelto ? "Resuelta" : "Pendiente"}
                </span>
              </div>

              <div className="solicitudes-detail-meta">
                <div className="solicitudes-meta-row">
                  <span className="solicitudes-meta-label">
                    <ClipboardList size={18} />
                    Tipo de solicitud
                  </span>
                  <span className="solicitudes-meta-value">
                    {solicitudSeleccionada.tipo_solicitud || "No especificado"}
                  </span>
                </div>

                <div className="solicitudes-meta-row">
                  <span className="solicitudes-meta-label">
                    <Clock3 size={18} />
                    Fecha de registro
                  </span>
                  <span className="solicitudes-meta-value">
                    {formatearFechaCorta(solicitudSeleccionada.creado_en)}
                  </span>
                </div>
              </div>

              <div className="solicitudes-desc-section">
                <div className="solicitudes-desc-label">
                  <MessageSquareText size={18} />
                  Descripción
                </div>
                <div className="solicitudes-desc-box">
                  {solicitudSeleccionada.descripcion || "Sin descripción registrada."}
                </div>
              </div>

              <button
                type="button"
                className="solicitudes-resolve-btn"
                disabled={detalleResuelto || actualizandoSolicitud}
                onClick={() => marcarSolicitudResuelta(solicitudSeleccionada.id)}
              >
                <Check size={19} />
                {detalleResuelto
                  ? "Solicitud resuelta"
                  : actualizandoSolicitud
                    ? "Guardando..."
                    : "Marcar como resuelta"}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
})()}
{/* ==========================================
    CONTACTOS Y SOPORTE - ESPECIALISTA
   ========================================== */}

{seccionMedico === "soporte" && (
  <div className="section-container-box support-view-container">
    {/* ENCABEZADO CONTACTOS Y SOPORTE */}
    <div className="support-header-banner support-header-redesign">
      <div className="support-title-cluster">
        <div className="support-icon-main">
          <Headset size={32} strokeWidth={2} />
        </div>
        <div>
          <h2>Contactos y Soporte</h2>
          <p>
            Canales de atención institucional, soporte técnico
            y recursos para el equipo médico.
          </p>
        </div>
      </div>

      <img
        src="/c-banner.png"
        alt=""
        className="support-banner-illustration"
      />
    </div>

    {/* TARJETAS DE CONTACTOS Y SOPORTE */}
    <div className="support-cards-grid support-cards-redesign">
      {/* TARJETA 1: PREGUNTAS FRECUENTES */}
      <div className="support-card-item support-card-faq">
        <div className="support-card-content">
          <div className="support-card-icon-circle">
            <CircleHelp size={25} strokeWidth={2} />
          </div>

          <h3>Preguntas Frecuentes</h3>

          <p>
            Consulta información sobre gestión de citas,
            expedientes y reportes de síntomas.
          </p>

          <button
            type="button"
            className="support-action-btn"
            onClick={() => setMostrarFaq(true)}
          >
            <span>Ver FAQ</span>
            <ArrowUpRight size={18} />
          </button>
        </div>

        <img
          src="/c-1.png"
          alt=""
          className="support-card-illustration"
        />
      </div>

      {/* TARJETA 2: CORREO */}
      <div className="support-card-item support-card-email">
        <div className="support-card-content">
          <div className="support-card-icon-circle">
            <Mail size={25} strokeWidth={2} />
          </div>

          <h3>Correo de Keralty</h3>

          <p>
            Comunícate para consultas institucionales,
            coordinación asistencial y solicitudes generales.
          </p>

          <a
            href="mailto:serviciocliente@keralty.com"
            className="support-action-link-btn"
          >
            <Mail size={17} />
            <span>serviciocliente@keralty.com</span>
          </a>
        </div>

        <img
          src="/c-2.png"
          alt=""
          className="support-card-illustration"
        />
      </div>

      {/* TARJETA 3: LÍNEAS DE ATENCIÓN */}
      <div className="support-card-item support-card-phone">
        <div className="support-card-content">
          <div className="support-card-icon-circle">
            <Phone size={25} strokeWidth={2} />
          </div>

          <h3>Líneas de Atención</h3>

          <p>
            Comunícate con el centro de atención institucional
            en horario laboral.
          </p>

          <a
            href="tel:018001234567"
            className="support-action-link-btn"
          >
            <Phone size={17} />
            <span>01 800 123 4567</span>
          </a>
        </div>

        <img
          src="/c-3.png"
          alt=""
          className="support-card-illustration"
        />
      </div>

      {/* TARJETA 4: SOPORTE TÉCNICO */}
      <div className="support-card-item support-card-tech">
        <div className="support-card-content">
          <div className="support-card-icon-circle">
            <Wrench size={25} strokeWidth={2} />
          </div>

          <h3>Soporte Técnico</h3>

          <p>
            Encuentra orientación sobre problemas de acceso,
            permisos y funcionamiento de la plataforma.
          </p>

          <button
            type="button"
            className="support-action-btn"
            onClick={() => {}}
          >
            <span>Centro de Soporte</span>
            <ArrowUpRight size={18} />
          </button>
        </div>

        <img
          src="/c-4.png"
          alt=""
          className="support-card-illustration"
        />
      </div>
    </div>

    {/* Banner de Información Importante */}
    <div className="support-important-banner">
      <span className="support-info-badge">
        <Info size={17} strokeWidth={2.5} />
      </span>
      <p>
        <strong>Información Importante:</strong> Radar Gástrico es una
        plataforma de seguimiento y apoyo clínico, no un canal de atención
        de urgencias. Ante emergencias médicas, active el protocolo o ruta
        de urgencias correspondiente.
      </p>
    </div>

    <div className="profile-footer-action" style={{ marginTop: "24px" }}>
      <button
        className="back-to-home-btn"
        onClick={() => setSeccionMedico("inicio")}
      >
        ← Volver al inicio
      </button>
    </div>

    {/* MODAL / VENTANA EMERGENTE DE PREGUNTAS FRECUENTES (FAQ) */}
    {mostrarFaq && (
      <div className="faq-modal-overlay">
        <div className="faq-modal-card">
          <div className="faq-modal-header">
            <h3>Preguntas Frecuentes - Personal Médico</h3>
            <button
              className="faq-close-btn"
              onClick={() => setMostrarFaq(false)}
            >
              ✕
            </button>
          </div>
          <div className="faq-modal-body">
            <div className="faq-item">
              <h4>¿Cómo gestionar los reportes de síntomas?</h4>
              <p>
                Ingresa a Reportes de síntomas desde el menú lateral.
                Allí podrás buscar registros, consultar sus detalles
                y archivarlos después de revisarlos.
              </p>
            </div>
            <div className="faq-item">
              <h4>¿Cómo consultar y actualizar expedientes?</h4>
              <p>
                Desde Pacientes puedes buscar un usuario, abrir su
                expediente y editar los datos autorizados mediante
                la opción Editar información.
              </p>
            </div>
            <div className="faq-item">
              <h4>¿Cómo gestionar las citas médicas?</h4>
              <p>
                En Gestión de citas puedes consultar las citas
                programadas, asignar nuevas citas y gestionar
                sus estados.
              </p>
            </div>
            <div className="faq-item">
              <h4>¿Qué hacer ante una emergencia médica?</h4>
              <p>
                Radar Gástrico no sustituye la atención médica de
                urgencias. Debe seguirse el protocolo institucional
                correspondiente.
              </p>
            </div>
          </div>
          <div className="faq-modal-footer">
            <button
              className="primary-submit-btn"
              onClick={() => setMostrarFaq(false)}
            >
              Cerrar ventana
            </button>
          </div>
        </div>
      </div>
    )}
  </div>
)}

{/* ==========================================
    REPORTES DE SÍNTOMAS - PORTAL MÉDICO
   ========================================== */}

{seccionMedico === "reportes" && (() => {
  const reportesActivos = listaReportesMedico.filter(
    (r) => !r.archivado
  );

  const totalSeveros = reportesActivos.filter(
    (r) => Number(r.intensidad) >= 7
  ).length;

  const totalModerados = reportesActivos.filter(
    (r) =>
      Number(r.intensidad) >= 4 &&
      Number(r.intensidad) < 7
  ).length;

  const totalLeves = reportesActivos.filter(
    (r) => Number(r.intensidad) < 4
  ).length;

  const reportesFiltrados = listaReportesMedico.filter((rep) => {
    const nombre = (rep.paciente?.nombre || "").toLowerCase();
    const sintoma = (rep.sintoma || "").toLowerCase();
    const busqueda = busquedaReporte.toLowerCase().trim();

    const coincideTexto =
      nombre.includes(busqueda) ||
      sintoma.includes(busqueda);

    const coincideEstado =
      filtroEstadoReporte === "todos" ||
      (
        filtroEstadoReporte === "no_archivados" &&
        !rep.archivado
      ) ||
      (
        filtroEstadoReporte === "archivados" &&
        Boolean(rep.archivado)
      );

    return coincideTexto && coincideEstado;
  });

  const porPagina = 6;

  const totalPaginas = Math.max(
    1,
    Math.ceil(reportesFiltrados.length / porPagina)
  );

  const paginaSegura = Math.min(
    paginaReporte,
    totalPaginas
  );

  const inicioIdx = (paginaSegura - 1) * porPagina;

  const reportesPagina = reportesFiltrados.slice(
    inicioIdx,
    inicioIdx + porPagina
  );

  const semaforoDetalle = reporteSeleccionado
    ? obtenerSemaforoIntensidad(
        reporteSeleccionado.intensidad
      )
    : null;

  const claseSeveridad = (intensidad) => {
    const valor = Number(intensidad);

    if (valor >= 7) return "severo";
    if (valor >= 4) return "moderado";
    return "leve";
  };

  const fechaReporte = (fecha) => {
    if (!fecha) return "Sin fecha";

    const valor = new Date(fecha);
    if (Number.isNaN(valor.getTime())) return "Sin fecha";

    return valor.toLocaleDateString("es-CO", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  };

  const horaReporte = (fecha) => {
    if (!fecha) return "";

    const valor = new Date(fecha);
    if (Number.isNaN(valor.getTime())) return "";

    return valor.toLocaleTimeString("es-CO", {
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  return (
    <div className="reportes-medico-redesign">

      {/* BANNER PRINCIPAL */}
      <div className="reportes-nuevo-banner">
        <div className="reportes-banner-contenido">
          <div className="reportes-banner-icono-lucide">
            <ChartNoAxesColumnIncreasing
              size={30}
              strokeWidth={2}
            />
          </div>

          <div className="reportes-banner-titulo">
            <h2>Reportes de Síntomas</h2>
            <p>
              Revisa los reportes enviados por tus pacientes,
              conoce el detalle y archívalos tras su lectura.
            </p>
          </div>
        </div>
      </div>

      {/* TARJETAS DE SEVERIDAD */}
      <div className="reportes-estadisticas">
        <div className="reporte-estadistica severos">
          <img
            src="/reportes-icono-severo.png"
            alt=""
            className="reporte-estadistica-imagen"
          />
          <div className="reporte-estadistica-contenido">
            <strong>{totalSeveros}</strong>
            <span>Severos</span>
          </div>
        </div>

        <div className="reporte-estadistica moderados">
          <img
            src="/reportes-icono-moderado.png"
            alt=""
            className="reporte-estadistica-imagen"
          />
          <div className="reporte-estadistica-contenido">
            <strong>{totalModerados}</strong>
            <span>Moderados</span>
          </div>
        </div>

        <div className="reporte-estadistica leves">
          <img
            src="/reportes-icono-leve.png"
            alt=""
            className="reporte-estadistica-imagen"
          />
          <div className="reporte-estadistica-contenido">
            <strong>{totalLeves}</strong>
            <span>Leves</span>
          </div>
        </div>
      </div>

      {mensaje && (
        <p className="success-msg">{mensaje}</p>
      )}

      {/* CONTENIDO DE DOS COLUMNAS */}
      <div className="reportes-nuevo-layout">
        {/* COLUMNA IZQUIERDA - LISTADO */}
        <div className="reportes-listado-panel">
          <div className="reportes-filtros">
            <div className="reportes-busqueda">
              <Search size={21} strokeWidth={2.1} />
              <input
                type="text"
                placeholder="Buscar por paciente o síntoma..."
                value={busquedaReporte}
                onChange={(e) => {
                  setBusquedaReporte(e.target.value);
                  setPaginaReporte(1);
                }}
              />
            </div>

            <select
              className="reportes-estado-select"
              value={filtroEstadoReporte}
              onChange={(e) => {
                setFiltroEstadoReporte(e.target.value);
                setPaginaReporte(1);
              }}
            >
              <option value="no_archivados">No archivados</option>
              <option value="archivados">Archivados</option>
              <option value="todos">Todos los estados</option>
            </select>
          </div>

          <div className="reportes-lista-items">
            {reportesPagina.length === 0 ? (
              <div className="reportes-vacio">
                No hay reportes que coincidan con el filtro.
              </div>
            ) : (
              reportesPagina.map((rep) => {
                const sem = obtenerSemaforoIntensidad(
                  rep.intensidad
                );
                const activo =
                  reporteSeleccionado?.id === rep.id;
                const severidad = claseSeveridad(
                  rep.intensidad
                );

                return (
                  <button
                    type="button"
                    key={rep.id}
                    className={`reporte-lista-item ${severidad} ${
                      activo ? "seleccionado" : ""
                    }`}
                    onClick={() =>
                      setReporteSeleccionado(rep)
                    }
                    aria-pressed={activo}
                  >
                    <div className="reporte-item-iconos">
                      {!rep.archivado && (
                        <span className="reporte-punto-nuevo" />
                      )}
                      <Mail size={22} strokeWidth={1.9} />
                    </div>

                    <div className="reporte-item-info">
                      <strong>
                        {rep.paciente?.nombre || "Paciente"}
                      </strong>
                      <span>{rep.sintoma}</span>
                    </div>

                    <div className="reporte-item-fecha">
                      <span>{fechaReporte(rep.creado_en)}</span>
                      <span>{horaReporte(rep.creado_en)}</span>
                    </div>

                    <span
                      className={`reporte-severidad-badge ${severidad}`}
                    >
                      {sem.etiqueta}
                    </span>
                  </button>
                );
              })
            )}
          </div>

          <div className="reportes-paginacion">
            <div className="reportes-paginacion-total">
              <Info size={19} />
              <span>
                Mostrando {reportesPagina.length} de{" "}
                {reportesFiltrados.length} reportes
              </span>
            </div>

            <div className="reportes-paginacion-controles">
              <button
                type="button"
                disabled={paginaSegura <= 1}
                onClick={() =>
                  setPaginaReporte((p) =>
                    Math.max(1, p - 1)
                  )
                }
                aria-label="Página anterior"
              >
                <ChevronLeft size={19} />
              </button>

              <strong>
                {paginaSegura} / {totalPaginas}
              </strong>

              <button
                type="button"
                disabled={paginaSegura >= totalPaginas}
                onClick={() =>
                  setPaginaReporte((p) =>
                    Math.min(totalPaginas, p + 1)
                  )
                }
                aria-label="Página siguiente"
              >
                <ChevronRight size={19} />
              </button>
            </div>
          </div>
        </div>

        {/* COLUMNA DERECHA - DETALLE DINÁMICO */}
        <div className="reportes-detalle-panel">
          {!reporteSeleccionado ? (
            <div className="reportes-detalle-vacio">
              <ClipboardList size={42} />
              <p>
                Selecciona un reporte de la lista para
                consultar su información.
              </p>
            </div>
          ) : (
            <>
              <div className="reportes-detalle-header">
                <div className="reportes-detalle-header-titulo">
                  <span className="reportes-detalle-header-icon">
                    <Mail size={23} />
                  </span>
                  <h3>Reporte de Síntomas</h3>
                </div>

                <span className="reportes-archivo-estado">
                  {reporteSeleccionado.archivado
                    ? "Archivado"
                    : "No archivado"}
                </span>
              </div>

              <div className="reportes-detalle-paciente">
                <div className="reportes-detalle-avatar">
                  <UserRound size={25} />
                </div>

                <div className="reportes-detalle-paciente-info">
                  <strong>
                    {reporteSeleccionado.paciente?.nombre ||
                      "Paciente"}
                  </strong>
                  <span>
                    ID:{" "}
                    {reporteSeleccionado.id
                      ?.slice(0, 8)
                      .toUpperCase()}
                  </span>
                </div>

                <div className="reportes-detalle-fecha">
                  <CalendarDays size={18} />
                  <span>
                    {reporteSeleccionado.creado_en
                      ? new Date(
                          reporteSeleccionado.creado_en
                        ).toLocaleString("es-CO")
                      : "Sin fecha"}
                  </span>
                </div>

                <span
                  className={`reporte-severidad-badge ${claseSeveridad(
                    reporteSeleccionado.intensidad
                  )}`}
                >
                  {semaforoDetalle?.etiqueta}
                </span>
              </div>

              <div className="reportes-detalle-datos">
                <div className="reporte-detalle-fila">
                  <div className="reporte-detalle-etiqueta">
                    <Stethoscope size={19} />
                    <span>Síntoma presentado</span>
                  </div>
                  <strong>
                    {reporteSeleccionado.sintoma}
                  </strong>
                </div>

                <div className="reporte-detalle-fila">
                  <div className="reporte-detalle-etiqueta">
                    <CalendarDays size={19} />
                    <span>Desde cuándo</span>
                  </div>
                  <strong>
                    {reporteSeleccionado.duracion ||
                      "No especificado"}
                  </strong>
                </div>

                <div className="reporte-detalle-fila">
                  <div className="reporte-detalle-etiqueta">
                    <ChartNoAxesColumnIncreasing size={19} />
                    <span>Intensidad</span>
                  </div>
                  <strong>
                    {reporteSeleccionado.intensidad} / 10{" "}
                    ({semaforoDetalle?.etiqueta})
                  </strong>
                </div>
              </div>

              <div className="reportes-detalle-acciones">
                <img
                  src="/reportes-icono-portapapeles.png"
                  alt=""
                  className="reportes-detalle-ilustracion"
                  aria-hidden="true"
                />
                <button
                  type="button"
                  className="reportes-archivar-btn"
                  disabled={Boolean(reporteSeleccionado.archivado)}
                  onClick={() =>
                    archivarReporteMedico(
                      reporteSeleccionado.id
                    )
                  }
                >
                  <Archive size={20} />
                  {reporteSeleccionado.archivado
                    ? "Ya archivado"
                    : "Archivar reporte"}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
})()}

            {/* ============================================= */}
            {/* SECCIÓN PRINCIPAL: PACIENTES - REDISEÑO */}
            {/* ============================================= */}
            {seccionMedico === "pacientes" && (
              <div className="section-container-box pacientes-medico-page">
                {/* BANNER SUPERIOR */}
                <div className="pacientes-medico-banner">
                  <div
                    className="pacientes-medico-wave"
                    aria-hidden="true"
                  ></div>

                  <div className="pacientes-medico-banner-content">
                    <div className="pacientes-medico-banner-icon">
                      <UsersRound size={31} strokeWidth={2.2} />
                    </div>

                    <div className="pacientes-medico-banner-text">
                      <h2>Pacientes</h2>
                      <p>
                        Consulta la información y el historial
                        de seguimiento de tus pacientes.
                      </p>
                    </div>
                  </div>
                </div>

                {/* BUSCADOR */}
                <div className="pacientes-medico-search">
                  <Search size={21} strokeWidth={2.3} />
                  <input
                    type="text"
                    placeholder="Buscar paciente por nombre o código..."
                    value={busquedaPaciente}
                    onChange={(e) => setBusquedaPaciente(e.target.value)}
                  />
                </div>

                {errorResumenPacientes && (
                  <p className="error-msg" role="alert">
                    {errorResumenPacientes}
                  </p>
                )}
                {mensaje && !pacienteSeleccionadoModal && (
                  <p className="success-msg" role="status">
                    {mensaje}
                  </p>
                )}

                {/* LISTADO DINÁMICO */}
                <div className="pacientes-medico-lista">
                  {listaPacientes
                    .filter((paciente) => {
                      const busqueda = busquedaPaciente
                        .toLowerCase()
                        .trim();
                      const nombre = (paciente.nombre || "")
                        .toLowerCase();
                      const codigo = `RG-${paciente.id.slice(0, 8)}`
                        .toLowerCase();

                      return (
                        nombre.includes(busqueda) ||
                        codigo.includes(busqueda) ||
                        paciente.id.toLowerCase().includes(busqueda)
                      );
                    })
                    .length === 0 ? (
                    <div className="pacientes-medico-vacio">
                      No se encontraron pacientes con ese criterio.
                    </div>
                  ) : (
                    listaPacientes
                      .filter((paciente) => {
                        const busqueda = busquedaPaciente
                          .toLowerCase()
                          .trim();
                        const nombre = (paciente.nombre || "")
                          .toLowerCase();
                        const codigo = `RG-${paciente.id.slice(0, 8)}`
                          .toLowerCase();

                        return (
                          nombre.includes(busqueda) ||
                          codigo.includes(busqueda) ||
                          paciente.id.toLowerCase().includes(busqueda)
                        );
                      })
                      .map((paciente, index) => {
                        const totalCitas =
                          resumenPacientes[paciente.id]?.citas ?? 0;
                        const totalMedicamentos =
                          resumenPacientes[paciente.id]?.medicamentos ?? 0;

                        return (
                          <div
                            key={paciente.id}
                            className="pacientes-medico-ficha"
                          >
                            {/* AVATAR */}
                            <div
                              className={`pacientes-medico-avatar avatar-${index % 4}`}
                            >
                              <UserRound
                                size={29}
                                strokeWidth={2.2}
                              />
                            </div>

                            {/* DATOS DEL PACIENTE */}
                            <div className="pacientes-medico-info">
                              <h3>{paciente.nombre}</h3>
                              <span className="pacientes-medico-codigo">
                                RG-{paciente.id.slice(0, 8).toUpperCase()}
                              </span>

                              <div className="pacientes-medico-detalles">
                                <span>
                                  <UserRound size={13} />
                                  {paciente.edad != null
                                    ? `${paciente.edad} años`
                                    : "Edad no registrada"}
                                </span>
                                <span className="pacientes-detalle-separador">
                                  |
                                </span>
                                <span>
                                  {paciente.genero || "No especificado"}
                                </span>
                              </div>
                            </div>

                            {/* INDICADORES */}
                            <div className="pacientes-medico-indicadores">
                              <div className="pacientes-medico-indicador citas">
                                <CalendarDays
                                  size={23}
                                  strokeWidth={2.1}
                                />
                                <div>
                                  <span className="indicador-etiqueta">
                                    Citas asignadas
                                  </span>
                                  <strong>
                                    {cargandoResumenPacientes
                                      ? "Cargando..."
                                      : errorResumenPacientes
                                        ? "No disponible"
                                        : `${totalCitas} ${
                                            totalCitas === 1 ? "cita" : "citas"
                                          }`}
                                  </strong>
                                </div>
                              </div>

                              <div className="pacientes-medico-indicador medicamentos">
                                <Pill
                                  size={23}
                                  strokeWidth={2.1}
                                />
                                <div>
                                  <span className="indicador-etiqueta">
                                    Medicamentos asignados
                                  </span>
                                  <strong>
                                    {cargandoResumenPacientes
                                      ? "Cargando..."
                                      : errorResumenPacientes
                                        ? "No disponible"
                                        : `${totalMedicamentos} ${
                                            totalMedicamentos === 1
                                              ? "medicamento"
                                              : "medicamentos"
                                          }`}
                                  </strong>
                                </div>
                              </div>
                            </div>

                            {/* ACCIÓN */}
                            <div className="pacientes-medico-acciones">
                              <button
                                type="button"
                                className="pacientes-medico-ver-btn"
                                onClick={() =>
                                  abrirExpedientePaciente(paciente)
                                }
                              >
                                <Eye size={19} strokeWidth={2.2} />
                                Ver perfil
                              </button>
                            </div>
                          </div>
                        );
                      })
                  )}
                </div>

                {/* TOTAL DE PACIENTES */}
                <div className="pacientes-medico-footer">
                  <div className="pacientes-medico-footer-icon">
                    <Info size={21} strokeWidth={2.2} />
                  </div>
                  <strong>
                    Total de pacientes en el sistema:{" "}
                    {listaPacientes.length}
                  </strong>
                </div>
              </div>
            )}
          
            {/* EXPEDIENTE EDITABLE DEL PACIENTE */}
            {pacienteSeleccionadoModal && (
              <div
                className="faq-modal-overlay"
                role="presentation"
              >
                <div
                  className="faq-modal-card expediente-medico-modal"
                  role="dialog"
                  aria-modal="true"
                  aria-label="Expediente del paciente"
                >
                  {/* ENCABEZADO DEL EXPEDIENTE */}
                  <div className="faq-modal-header expediente-header-moderno">
                    <div className="expediente-header-info">
                      <div className="expediente-header-icon">
                        <FolderHeart size={32} strokeWidth={1.9} />
                      </div>

                      <div className="expediente-header-texto">
                        <h3>
                          Expediente del Paciente:{" "}
                          {pacienteSeleccionadoModal.nombre}
                        </h3>

                        <p>
                          Consulta y edita la información personal,
                          de contacto y clínica.
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="faq-close-btn"
                      onClick={cerrarExpedientePaciente}
                      disabled={guardandoPacienteMedico}
                      aria-label="Cerrar expediente"
                    >
                      <X size={23} strokeWidth={2.2} />
                    </button>
                  </div>
                  <form onSubmit={guardarExpedientePaciente}>
                    <div className="faq-modal-body expediente-form-body">
                      {/* DATOS PERSONALES */}
                      <section className="profile-section-block">
                        <h4>
                          <span className="expediente-seccion-icon">
                            <UserRound size={22} />
                          </span>
                          Datos Personales
                        </h4>
                        <div className="expediente-fields-grid">
                          <label>
                            Nombre completo
                            <input
                              type="text"
                              value={formularioPaciente.nombre}
                              onChange={(e) =>
                                cambiarCampoPaciente("nombre", e.target.value)
                              }
                              disabled={!editandoPacienteMedico}
                              required
                            />
                          </label>

                          <label>
                            Documento
                            <input
                              type="text"
                              value={formularioPaciente.documento}
                              onChange={(e) =>
                                cambiarCampoPaciente("documento", e.target.value)
                              }
                              disabled={!editandoPacienteMedico}
                            />
                          </label>

                          <label>
                            Edad
                            <input
                              type="number"
                              min="0"
                              max="120"
                              value={formularioPaciente.edad}
                              onChange={(e) =>
                                cambiarCampoPaciente("edad", e.target.value)
                              }
                              disabled={!editandoPacienteMedico}
                            />
                          </label>

                          <label>
                            Género
                            <select
                              value={formularioPaciente.genero}
                              onChange={(e) =>
                                cambiarCampoPaciente("genero", e.target.value)
                              }
                              disabled={!editandoPacienteMedico}
                            >
                              <option value="">No especificado</option>
                              <option value="Femenino">Femenino</option>
                              <option value="Masculino">Masculino</option>
                              <option value="Otro">Otro</option>
                            </select>
                          </label>

                          <label>
                            Correo electrónico
                            <input
                              type="email"
                              value={pacienteSeleccionadoModal.correo ?? ""}
                              placeholder="No registrado"
                              readOnly
                              title="El correo de acceso se administra por Supabase Auth"
                            />
                          </label>
                        </div>
                      </section>

                      {/* CONTACTO DE EMERGENCIA */}
                      <section className="profile-section-block">
                        <h4>
                          <span className="expediente-seccion-icon">
                            <Phone size={22} />
                          </span>
                          Contacto de Emergencia
                        </h4>
                        <div className="expediente-fields-grid">
                          <label>
                            Nombre del contacto
                            <input
                              type="text"
                              value={formularioPaciente.contacto_emergencia_nombre}
                              onChange={(e) =>
                                cambiarCampoPaciente(
                                  "contacto_emergencia_nombre",
                                  e.target.value
                                )
                              }
                              disabled={!editandoPacienteMedico}
                            />
                          </label>

                          <label>
                            Teléfono
                            <input
                              type="tel"
                              value={formularioPaciente.contacto_emergencia_telefono}
                              onChange={(e) =>
                                cambiarCampoPaciente(
                                  "contacto_emergencia_telefono",
                                  e.target.value
                                )
                              }
                              disabled={!editandoPacienteMedico}
                            />
                          </label>

                          <label>
                            Parentesco
                            <input
                              type="text"
                              value={formularioPaciente.contacto_emergencia_parentesco}
                              onChange={(e) =>
                                cambiarCampoPaciente(
                                  "contacto_emergencia_parentesco",
                                  e.target.value
                                )
                              }
                              disabled={!editandoPacienteMedico}
                            />
                          </label>
                        </div>
                      </section>

                      {/* DATOS CLÍNICOS */}
                      <section className="profile-section-block">
                        <h4>
                          <span className="expediente-seccion-icon">
                            <HeartPulse size={22} />
                          </span>
                          Datos Clínicos Básicos
                        </h4>
                        <div className="expediente-fields-grid">
                          <label>
                            Alergias conocidas
                            <textarea
                              value={formularioPaciente.alergias}
                              onChange={(e) =>
                                cambiarCampoPaciente("alergias", e.target.value)
                              }
                              disabled={!editandoPacienteMedico}
                              rows={2}
                            />
                          </label>

                          <label>
                            Enfermedades previas
                            <textarea
                              value={formularioPaciente.enfermedades_previas}
                              onChange={(e) =>
                                cambiarCampoPaciente(
                                  "enfermedades_previas",
                                  e.target.value
                                )
                              }
                              disabled={!editandoPacienteMedico}
                              rows={2}
                            />
                          </label>

                          <label>
                            Medicamentos habituales
                            <textarea
                              value={formularioPaciente.medicamentos_habituales}
                              onChange={(e) =>
                                cambiarCampoPaciente(
                                  "medicamentos_habituales",
                                  e.target.value
                                )
                              }
                              disabled={!editandoPacienteMedico}
                              rows={2}
                            />
                          </label>

                          <label>
                            Grupo sanguíneo
                            <select
                              value={formularioPaciente.grupo_sanguineo}
                              onChange={(e) =>
                                cambiarCampoPaciente(
                                  "grupo_sanguineo",
                                  e.target.value
                                )
                              }
                              disabled={!editandoPacienteMedico}
                            >
                              <option value="">No registrado</option>
                              {[
                                "A+", "A-", "B+", "B-",
                                "AB+", "AB-", "O+", "O-"
                              ].map((grupo) => (
                                <option key={grupo} value={grupo}>
                                  {grupo}
                                </option>
                              ))}
                            </select>
                          </label>
                        </div>
                      </section>

                      {mensaje && (
                        <p className="success-msg" role="status">
                          {mensaje}
                        </p>
                      )}
                      {errorEdicionPaciente && (
                        <p className="error-msg" role="alert">
                          {errorEdicionPaciente}
                        </p>
                      )}
                    </div>

                    {/* BOTONES DE EDICIÓN */}
                    <div className="faq-modal-footer expediente-footer">
                      {!editandoPacienteMedico ? (
                        <>
                          <button
                            type="button"
                            className="edit-btn-outline"
                            onClick={() =>
                              setEditandoPacienteMedico(true)
                            }
                          >
                            Editar información
                          </button>

                          <button
                            type="button"
                            className="primary-submit-btn"
                            onClick={cerrarExpedientePaciente}
                          >
                            Cerrar expediente
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            type="button"
                            className="edit-btn-outline"
                            disabled={guardandoPacienteMedico}
                            onClick={() =>
                              abrirExpedientePaciente(
                                pacienteSeleccionadoModal
                              )
                            }
                          >
                            Cancelar
                          </button>

                          <button
                            type="submit"
                            className="primary-submit-btn"
                            disabled={guardandoPacienteMedico}
                          >
                            {guardandoPacienteMedico
                              ? "Guardando..."
                              : "Guardar cambios"}
                          </button>
                        </>
                      )}
                    </div>
                  </form>
                </div>
              </div>
            )}

          </main>
        </div>
      )}
      
      {/* 4. DASHBOARD DEL PACIENTE */}
      {pantalla === "dashboard-paciente" && (
        <div
          className={`patient-dashboard-layout patient-portal-layout ${
            menuContraido ? "menu-contraido" : ""
          } ${menuMovilAbierto ? "menu-movil-abierto" : ""}`}
        >
          {menuMovilAbierto && (
            <button
              type="button"
              className="mobile-menu-backdrop"
              onClick={() => setMenuMovilAbierto(false)}
              aria-label="Cerrar menú"
            />
          )}
          <aside className="sidebar-nav">
              <button
                type="button"
                className="mobile-menu-close"
                onClick={() => setMenuMovilAbierto(false)}
                aria-label="Cerrar menú"
              >
                <X size={22} />
              </button>
              <button
                type="button"
                className="sidebar-toggle"
                onClick={() => setMenuContraido(!menuContraido)}
                title={menuContraido ? "Desplegar menú" : "Contraer menú"}
                aria-label={menuContraido ? "Desplegar menú" : "Contraer menú"}
              >
                {menuContraido ? "☰" : "‹"}
              </button>

              <div className="sidebar-brand">
                <img
                  className="keralty-logo-sidebar"
                  src="/keralty-seeklogo.png"
                  alt="Keralty"
                />
              </div>

              <nav
                className="sidebar-menu"
                onClick={(e) => {
                  if (e.target.closest("button")) {
                    setMenuMovilAbierto(false);
                  }
                }}
              >

                {/* INICIO */}
                <button
                  className={`sidebar-item ${
                    seccionPaciente === "inicio" ? "active" : ""
                  }`}
                  onClick={() => {
                    setSeccionPaciente("inicio");

                    if (usuarioActivo?.id) {
                      cargarDatosClinicos(usuarioActivo.id);
                      cargarCitasPaciente(usuarioActivo.id);
                    }
                  }}
                >
                  <House size={20} strokeWidth={2} />
                  <span>Inicio</span>
                </button>

                {/* MI PERFIL */}
                <button
                  className={`sidebar-item ${seccionPaciente === "perfil" ? "active" : ""}`}
                  onClick={() => setSeccionPaciente("perfil")}
                >
                  <UserRound size={20} strokeWidth={2} />
                  <span>Mi Perfil</span>
                </button>

                {/* MIS REPORTES */}
                <button
                  className={`sidebar-item ${seccionPaciente === "reportes" ? "active" : ""}`}
                  onClick={() => setSeccionPaciente("reportes")}
                >
                  <ChartNoAxesColumnIncreasing size={20} strokeWidth={2} />
                  <span>Mis Reportes</span>
                </button>

                {/* SOLICITUDES */}
                <button
                  className={`sidebar-item ${seccionPaciente === "solicitudes" ? "active" : ""}`}
                  onClick={() => setSeccionPaciente("solicitudes")}
                >
                  <ClipboardList size={20} strokeWidth={2} />
                  <span>Solicitudes</span>
                </button>

                {/* CONTACTOS Y SOPORTE */}
                <button
                  className={`sidebar-item ${seccionPaciente === "soporte" ? "active" : ""}`}
                  onClick={() => setSeccionPaciente("soporte")}
                >
                  <Headset size={20} strokeWidth={2} />
                  <span>Contactos y Soporte</span>
                </button>

              </nav>

              <button
                className="sidebar-logout"
                onClick={cerrarSesion}
              >
                <LogOut size={20} strokeWidth={2} />
                <span>Cerrar sesión</span>
              </button>

          </aside>

          <main className="main-dashboard-area">
            <header className="topbar-dashboard">
              <button
                type="button"
                className="mobile-menu-trigger"
                onClick={() => setMenuMovilAbierto(true)}
                aria-label="Abrir menú de navegación"
              >
                <Menu size={23} />
              </button>
              <div className="topbar-left-cluster">
                <div className="topbar-brand-static">
                  <span className="topbar-brand-title">
                    Radar Gástrico
                  </span>
                  <span className="topbar-brand-subtitle">
                    Seguimiento y acompañamiento
                  </span>
                </div>
              </div>
              <div className="patient-portal-label">
                <ShieldCheck size={19} strokeWidth={2} />
                <span>Portal del paciente</span>
              </div>
            </header>

            {/* SECCIÓN: CONTACTOS Y SOPORTE */}
            {seccionPaciente === "soporte" && (
              <div className="section-container-box support-view-container">
                {/* ENCABEZADO CONTACTOS Y SOPORTE */}
                <div className="support-header-banner support-header-redesign">
                  <div className="support-title-cluster">
                    <div className="support-icon-main">
                      <Headset size={32} strokeWidth={2} />
                    </div>
                    <div>
                      <h2>Contactos y Soporte</h2>
                      <p>
                        Estamos aquí para ayudarte. Encuentra nuestros
                        canales de atención y recursos de soporte.
                      </p>
                    </div>
                  </div>

                  <img
                    src="/c-banner.png"
                    alt=""
                    className="support-banner-illustration"
                  />
                </div>

                {/* TARJETAS DE CONTACTOS Y SOPORTE */}
                <div className="support-cards-grid support-cards-redesign">
                  {/* TARJETA 1: PREGUNTAS FRECUENTES */}
                  <div className="support-card-item support-card-faq">
                    <div className="support-card-content">
                      <div className="support-card-icon-circle">
                        <CircleHelp size={25} strokeWidth={2} />
                      </div>

                      <h3>Preguntas Frecuentes</h3>

                      <p>
                        Resuelve tus dudas sobre citas, exámenes,
                        medicamentos y el uso de Radar Gástrico.
                      </p>

                      <button
                        type="button"
                        className="support-action-btn"
                        onClick={() => setMostrarFaq(true)}
                      >
                        <span>Ver FAQ</span>
                        <ArrowUpRight size={18} />
                      </button>
                    </div>

                    <img
                      src="/c-1.png"
                      alt=""
                      className="support-card-illustration"
                    />
                  </div>

                  {/* TARJETA 2: CORREO */}
                  <div className="support-card-item support-card-email">
                    <div className="support-card-content">
                      <div className="support-card-icon-circle">
                        <Mail size={25} strokeWidth={2} />
                      </div>

                      <h3>Correo de Keralty</h3>

                      <p>
                        Contáctanos por correo para consultas
                        generales o solicitudes.
                      </p>

                      <a
                        href="mailto:serviciocliente@keralty.com"
                        className="support-action-link-btn"
                      >
                        <Mail size={17} />
                        <span>serviciocliente@keralty.com</span>
                      </a>
                    </div>

                    <img
                      src="/c-2.png"
                      alt=""
                      className="support-card-illustration"
                    />
                  </div>

                  {/* TARJETA 3: LÍNEAS DE ATENCIÓN */}
                  <div className="support-card-item support-card-phone">
                    <div className="support-card-content">
                      <div className="support-card-icon-circle">
                        <Phone size={25} strokeWidth={2} />
                      </div>

                      <h3>Líneas de Atención</h3>

                      <p>
                        Comunícate con nuestro centro de atención
                        en horario laboral.
                      </p>

                      <a
                        href="tel:018001234567"
                        className="support-action-link-btn"
                      >
                        <Phone size={17} />
                        <span>01 800 123 4567</span>
                      </a>
                    </div>

                    <img
                      src="/c-3.png"
                      alt=""
                      className="support-card-illustration"
                    />
                  </div>

                  {/* TARJETA 4: SOPORTE TÉCNICO */}
                  <div className="support-card-item support-card-tech">
                    <div className="support-card-content">
                      <div className="support-card-icon-circle">
                        <Wrench size={25} strokeWidth={2} />
                      </div>

                      <h3>Soporte Técnico</h3>

                      <p>
                        ¿Problemas con la aplicación?
                        Encuentra ayuda y soluciones.
                      </p>

                      <button
                        type="button"
                        className="support-action-btn"
                        onClick={() => {}}
                      >
                        <span>Centro de Soporte</span>
                        <ArrowUpRight size={18} />
                      </button>
                    </div>

                    <img
                      src="/c-4.png"
                      alt=""
                      className="support-card-illustration"
                    />
                  </div>
                </div>

                {/* Banner de Información Importante */}
                <div className="support-important-banner">
                  <span className="support-info-badge">
                    <Info size={17} strokeWidth={2.5} />
                  </span>
                  <p><strong>Información Importante:</strong> Radar Gástrico no es un servicio de urgencias. Ante una emergencia médica, acude a urgencias o comunícate con tu EPS.</p>
                </div>

                <div className="profile-footer-action" style={{ marginTop: "24px" }}>
                  <button className="back-to-home-btn" onClick={() => setSeccionPaciente("inicio")}>
                    ← Volver al inicio
                  </button>
                </div>

                {/* MODAL / VENTANA EMERGENTE DE PREGUNTAS FRECUENTES (FAQ) */}
                {mostrarFaq && (
                  <div className="faq-modal-overlay">
                    <div className="faq-modal-card">
                      <div className="faq-modal-header">
                        <h3>Preguntas Frecuentes - Radar Gástrico</h3>
                        <button className="faq-close-btn" onClick={() => setMostrarFaq(false)}>✕</button>
                      </div>
                      <div className="faq-modal-body">
                        <div className="faq-item">
                          <h4>¿Qué es Radar Gástrico y cómo me ayuda?</h4>
                          <p>Es una plataforma de seguimiento clínico B2B2C intrapreneurship desarrollada para la red Keralty, orientada a monitorear síntomas digestivos y mitigar costos avanzados de salud gástrica.</p>
                        </div>
                        <div className="faq-item">
                          <h4>¿Cómo registro un nuevo síntoma?</h4>
                          <p>Accede a la sección "Mis Reportes" en el menú lateral, completa el formulario especificando la descripción, la fecha de inicio mediante el calendario y selecciona la intensidad correspondiente.</p>
                        </div>
                        <div className="faq-item">
                          <h4>¿Qué debo hacer en caso de una urgencia médica?</h4>
                          <p>Radar Gástrico es una herramienta de apoyo y monitoreo periódico, no un servicio de urgencias. Si experimentas síntomas agudos o severos, acude de inmediato a tu centro médico u hospitalario adscrito a Keralty.</p>
                        </div>
                      </div>
                      <div className="faq-modal-footer">
                        <button className="primary-submit-btn" onClick={() => setMostrarFaq(false)}>Cerrar ventana</button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
            {/* SECCIÓN: INICIO */}
            {seccionPaciente === "inicio" && (
              <div className="dashboard-content-grid">

                {/* TARJETA DE BIENVENIDA */}
                <div className="welcome-banner-card">
                  {/* Decoraciones del fondo */}
                  <div className="welcome-wave welcome-wave-one"></div>
                  <div className="welcome-wave welcome-wave-two"></div>
                  <div className="welcome-decoration-circle"></div>

                  {/* ZONA 1: BIENVENIDA */}
                  <div className="banner-text">
                    <h1>
                      ¡Hola, {usuarioActivo.nombre.split(" ")[0]}!
                    </h1>
                    <p>
                      Aquí encontrarás tus citas y seguimiento clínico.
                    </p>
                  </div>

                  {/* ZONA 2: MENSAJE */}
                  <div className="banner-center-area">
                    <div className="banner-badge">
                      <ShieldCheck size={19} strokeWidth={2} />
                      <span>Cuídate, estamos contigo.</span>
                    </div>
                  </div>

                  {/* ZONA 3: ILUSTRACIÓN */}
                  <div className="banner-right-area">
                    <img
                      src="/estomago.png"
                      alt=""
                      aria-hidden="true"
                      className="banner-stomach-image"
                    />
                  </div>
                </div>

                {/* CALENDARIO */}
                <div className="calendar-card">
                  <div className="calendar-header">
                    <h3 className="section-title-icon">
                      <CalendarDays size={23} strokeWidth={2} />
                      Tu calendario
                    </h3>
                    <div className="calendar-nav">
                      <button
                        type="button"
                        className="calendar-arrow-btn"
                        onClick={() => cambiarMes(-1)}
                        aria-label="Mes anterior"
                      >
                        <ChevronLeft size={20} />
                      </button>
                      <strong>{nombresMeses[mesActualIndex]} {anioActual}</strong>
                      <button
                        type="button"
                        className="calendar-arrow-btn"
                        onClick={() => cambiarMes(1)}
                        aria-label="Mes siguiente"
                      >
                        <ChevronRight size={20} />
                      </button>
                    </div>
                  </div>
                  <div className="calendar-table-grid">
                    <span className="day-name">Lun</span>
                    <span className="day-name">Mar</span>
                    <span className="day-name">Mié</span>
                    <span className="day-name">Jue</span>
                    <span className="day-name">Vie</span>
                    <span className="day-name">Sáb</span>
                    <span className="day-name">Dom</span>

                    {[...Array(ajusteInicio)].map((_, index) => (
                      <div
                        key={`empty-${index}`}
                        className="calendar-day empty"
                      />
                    ))}

                    {[...Array(totalDiasMes)].map((_, i) => {
                      const dia = i + 1;
                      const tieneCita = citas.some((c) => {
                        const dCita = new Date(c.fecha_hora);
                        return (
                          dCita.getDate() === dia &&
                          dCita.getMonth() === mesActualIndex &&
                          dCita.getFullYear() === anioActual
                        );
                      });

                      return (
                        <div
                          key={`day-${dia}`}
                          className={`calendar-day ${
                            tieneCita ? "has-appointment" : ""
                          }`}
                        >
                          {dia}
                          {tieneCita && <span className="dot-indicator" />}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* PRÓXIMAS CITAS */}
                <div className="appointments-section">
                  <h3 className="section-title-icon">
                    <CalendarCheck2 size={23} strokeWidth={2} />
                    Tus próximas citas
                  </h3>
                  {citas.length === 0 ? (
                    <div className="empty-notice-card">
                      <p>
                        No tienes citas médicas programadas en este momento.
                      </p>
                    </div>
                  ) : (
                    citas.map((cita) => {
                      const fechaObj = new Date(cita.fecha_hora);
                      const fechaFormateada = fechaObj.toLocaleDateString("es-CO", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      });
                      const horaFormateada = fechaObj.toLocaleTimeString("es-CO", {
                        hour: "2-digit",
                        minute: "2-digit",
                        hour12: true,
                      });

                      const textoEstado =
                        cita.estado === "aprovado"
                          ? "Aprobada"
                          : cita.estado === "sin aprovar"
                            ? "Sin aprobar"
                            : "No aprobada";

                      return (
                        <div
                          key={cita.id}
                          className="appointment-item-card"
                        >
                          <div className="appt-main-content">
                            <div className="appt-icon bg-blue">
                              <Stethoscope size={24} strokeWidth={1.9} />
                            </div>
                            <div className="appt-info">
                              <h4>{cita.titulo}</h4>
                              <p className="appt-detail-row">
                                <CalendarDays size={15} />
                                {fechaFormateada}
                              </p>
                              <p className="appt-detail-row">
                                <Clock3 size={15} />
                                {horaFormateada}
                              </p>
                            </div>
                          </div>

                          <div className="appt-status-area">
                            <span
                              className={`estado-pill ${
                                cita.estado === "aprovado"
                                  ? "confirmada"
                                  : cita.estado === "sin aprovar"
                                    ? "pendiente"
                                    : "cancelada"
                              }`}
                            >
                              {cita.estado === "aprovado" && (
                                <CheckCircle2 size={14} />
                              )}
                              {textoEstado}
                            </span>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>

                {/* MEDICAMENTOS */}
                <div className="medications-section">
                  <h3 className="section-title-icon">
                    <Pill size={23} strokeWidth={2} />
                    Tus medicamentos
                  </h3>

                  {medicamentos.length === 0 ? (
                    <div className="empty-notice-card med-empty-state">
                      <Pill size={26} strokeWidth={1.7} />
                      <p>No tienes medicamentos activos recetados actualmente.</p>
                    </div>
                  ) : (
                    medicamentos.map((med, idx) => {
                      const formatearFechaMed = (fechaStr) => {
                        if (!fechaStr) return "";

                        const partes = String(fechaStr)
                          .split("T")[0]
                          .split("-");

                        if (partes.length === 3) {
                          const d = new Date(
                            Number(partes[0]),
                            Number(partes[1]) - 1,
                            Number(partes[2])
                          );

                          if (!Number.isNaN(d.getTime())) {
                            return d.toLocaleDateString("es-CO", {
                              day: "numeric",
                              month: "long",
                              year: "numeric",
                            });
                          }
                        }

                        return fechaStr;
                      };

                      const nombreMed =
                        med.nombre_medicamento ||
                        med.medicamento ||
                        "Medicamento";
                      const estadoMed = med.estado || "Activo";

                      return (
                        <div
                          key={med.id || idx}
                          className="med-card-banner"
                        >
                          <div className="med-info">
                            <p className="med-dates med-detail-row">
                              <CalendarDays size={16} />
                              Desde {formatearFechaMed(
                                med.fecha_inicio
                              )} hasta {formatearFechaMed(
                                med.fecha_fin
                              )}
                            </p>
                            <h4 className="med-name">{nombreMed}</h4>
                          </div>

                          <div className="med-schedule">
                            <p className="med-detail-row">
                              <Clock3 size={16} />
                              {med.frecuencia}
                            </p>
                            <span className="badge-ongoing">{estadoMed}</span>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            )}

            {/* SECCIÓN: MIS SOLICITUDES */}
            {seccionPaciente === "solicitudes" && (
              <div className="section-container-box requests-view-container">
                {/* ENCABEZADO - MIS SOLICITUDES */}
                <div className="requests-new-header">
                  {/* Ondas decorativas */}
                  <div
                    className="requests-header-wave"
                    aria-hidden="true"
                  ></div>

                  {/* Contenido izquierdo */}
                  <div className="requests-header-content">
                    <div className="requests-header-icon">
                      <ClipboardList size={38} strokeWidth={2} />
                    </div>

                    {/* Separador vertical */}
                    <div className="requests-header-divider"></div>

                    <div className="requests-header-text">
                      <h2>Mis solicitudes</h2>
                      <p>
                        Realiza nuevas solicitudes y consulta el estado
                        de las que ya has enviado.
                      </p>

                      {/* Línea decorativa inferior */}
                      <div className="requests-header-accent"></div>
                    </div>
                  </div>

                  {/* Ilustración derecha */}
                  <div
                    className="requests-header-decoration"
                    aria-hidden="true"
                  >
                    <img
                      src="/solicitudes-banner.png"
                      alt=""
                      className="requests-banner-image"
                    />
                  </div>
                </div>

                {/* CONTADORES DE SOLICITUDES */}
                <div className="requests-counters-grid">
                  {/* PENDIENTES */}
                  <div className="counter-card-item counter-pending">
                    <div className="counter-icon-box blue">
                      <ClipboardList size={29} strokeWidth={1.9} />
                    </div>

                    <div className="counter-info">
                      <h3>
                        {listaSolicitudes.filter(
                          (s) => s.estado === "Pendiente"
                        ).length}
                      </h3>
                      <p>Pendientes</p>
                    </div>
                  </div>

                  {/* EN REVISIÓN */}
                  <div className="counter-card-item counter-review">
                    <div className="counter-icon-box yellow">
                      <Search size={29} strokeWidth={1.9} />
                    </div>

                    <div className="counter-info">
                      <h3>
                        {listaSolicitudes.filter(
                          (s) => s.estado === "En revisión"
                        ).length}
                      </h3>
                      <p>En revisión</p>
                    </div>
                  </div>

                  {/* RESUELTAS */}
                  <div className="counter-card-item counter-resolved">
                    <div className="counter-icon-box green">
                      <Check size={30} strokeWidth={2.5} />
                    </div>

                    <div className="counter-info">
                      <h3>
                        {listaSolicitudes.filter(
                          (s) => s.estado === "Resuelta"
                        ).length}
                      </h3>
                      <p>Resueltas</p>
                    </div>
                  </div>
                </div>

                {/* Contenedor principal en dos columnas (Formulario + Historial) */}
                <div className="requests-content-split">
                  
                  {/* Columna Izquierda: Formulario Nueva Solicitud */}
                  <div className="requests-form-card">
                    <div className="form-card-title-cluster">
                      <span className="plus-icon-badge">
                        <Plus size={22} strokeWidth={2.5} />
                      </span>
                      <h3>Nueva solicitud</h3>
                    </div>

                    <form onSubmit={enviarSolicitud} className="symptom-step-form">
                      <div className="step-block">
                        <label className="step-label">Tipo de solicitud <span className="req-star">*</span></label>
                        <div className="requests-custom-dropdown">
                          <button
                            type="button"
                            className="requests-dropdown-trigger"
                            aria-expanded={menuSolicitudesAbierto}
                            aria-controls="requests-options-list"
                            onClick={() =>
                              setMenuSolicitudesAbierto((prev) => !prev)
                            }
                          >
                            <span>{tipoSol}</span>

                            <ChevronDown
                              size={19}
                              className={
                                menuSolicitudesAbierto ? "rotated" : ""
                              }
                            />
                          </button>

                          {menuSolicitudesAbierto && (
                            <div
                              id="requests-options-list"
                              className="requests-dropdown-menu"
                            >
                              {opcionesSolicitud.map((opcion) => {
                                const Icono = opcion.icono;
                                const seleccionada = tipoSol === opcion.texto;

                                return (
                                  <button
                                    key={opcion.texto}
                                    type="button"
                                    className={`requests-dropdown-option ${
                                      seleccionada ? "selected" : ""
                                    }`}
                                    aria-pressed={seleccionada}
                                    onClick={() => {
                                      setTipoSol(opcion.texto);
                                      setMenuSolicitudesAbierto(false);
                                    }}
                                  >
                                    <Icono
                                      size={19}
                                      strokeWidth={1.9}
                                    />

                                    <span>{opcion.texto}</span>
                                  </button>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="step-block">
                        <label className="step-label">Descripción de la solicitud <span className="req-star">*</span></label>
                        <textarea
                          className="symptom-textarea"
                          placeholder="Describe brevemente tu solicitud..."
                          value={descSol}
                          onChange={(e) => setDescSol(e.target.value)}
                          maxLength={500}
                          required
                        />
                        <span className="char-counter-text">{descSol.length} / 500</span>
                      </div>

                      {mensaje && <p className="success-msg" style={{ margin: "0" }}>{mensaje}</p>}

                      <div className="symptom-form-footer" style={{ border: "none", padding: "0" }}>
                        <div className="info-notice-pill" style={{ fontSize: "0.82rem" }}>
                          <span className="info-icon">ℹ</span> Las solicitudes son atendidas por el equipo asistencial y administrativo de la Red Keralty.
                        </div>
                        <button type="submit" className="primary-submit-btn send-report-btn">
                          ✈ Enviar solicitud
                        </button>
                      </div>
                    </form>
                  </div>

                  {/* Columna Derecha: Historial Reciente */}
                  <div className="requests-history-card">
                    <div className="history-header-title">
                      <span className="history-title-icon">
                        <Clock3 size={22} strokeWidth={2} />
                      </span>
                      <h3>Historial reciente</h3>
                    </div>

                    <div className="history-items-list">
                      {listaSolicitudes.length === 0 ? (
                        <p className="empty-text" style={{ textAlign: "center", padding: "30px 0" }}>No has realizado solicitudes todavía.</p>
                      ) : (
                        listaSolicitudes.map((sol) => {
                          const idCorto = `SOL-${sol.id.slice(0, 8).toUpperCase()}`;
                          const fechaFormateada = new Date(sol.creado_en).toLocaleDateString("es-CO", { day: '2-digit', month: 'short', year: 'numeric' });
                          const estadoClase = sol.estado === "Pendiente" ? "badge-pending" : sol.estado === "En revisión" ? "badge-review" : "badge-resolved";
                          
                          return (
                            <div key={sol.id} className="history-item-row">
                              <div className="history-item-info">
                                <strong>{idCorto}</strong>
                                <p>📅 {fechaFormateada}</p>
                                <span className="history-desc-preview">{sol.tipo_solicitud}</span>
                              </div>
                              <span className={`history-status-badge ${estadoClase}`}>{sol.estado}</span>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </div>

                </div>

                <div className="profile-footer-action" style={{ marginTop: "32px" }}>
                  <button className="back-to-home-btn" onClick={() => setSeccionPaciente("inicio")}>
                    ← Volver al inicio
                  </button>
                </div>
              </div>
            )}
            {/* SECCIÓN: MI PERFIL */}
            {seccionPaciente === "perfil" && (
              <div className="profile-view-wrapper">
                <div className="profile-page-header">
                  <span className="profile-header-icon">
                    <UserRound size={28} strokeWidth={2} />
                  </span>
                  <div>
                    <h1>Mi Perfil</h1>
                    <p>Consulta tu información clínica y mantén actualizado tu contacto de emergencia.</p>
                  </div>
                </div>

                {mensaje && (
                  <p className="success-msg" style={{ marginBottom: "16px" }}>
                    {mensaje}
                  </p>
                )}

                <div className="profile-card-container">
                  {/* 1. DATOS PERSONALES (Solo lectura) */}
                  <section className="profile-section-block">
                    <div className="section-title-header">
                      <span className="blue-circle-icon">
                        <UserRound size={21} strokeWidth={2} />
                      </span>
                      <h2>Datos Personales</h2>
                    </div>
                    <div className="profile-data-grid four-columns">
                      <div className="data-field">
                        <label>Nombre completo</label>
                        <span>{usuarioActivo.nombre}</span>
                      </div>
                      <div className="data-field">
                        <label>N° de Documento</label>
                        <span>{usuarioActivo.documento}</span>
                      </div>
                      <div className="data-field">
                        <label>Edad</label>
                        <span>{usuarioActivo.edad} años</span>
                      </div>
                      <div className="data-field">
                        <label>Género</label>
                        <span>{usuarioActivo.genero}</span>
                      </div>
                      <div className="data-field">
                        <label>Correo electrónico</label>
                        <span>{usuarioActivo.correo}</span>
                      </div>
                    </div>
                  </section>

                  <hr className="profile-divider" />

                  {/* 2. CONTACTO DE EMERGENCIA (Única sección editable por el paciente) */}
                  <section className="profile-section-block">
                    <div className="section-title-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <span className="red-circle-icon">
                          <PhoneCall size={21} strokeWidth={2} />
                        </span>
                        <h2>Contacto de Emergencia</h2>
                      </div>
                      {!editandoPerfil && (
                        <button type="button" className="edit-btn-outline" onClick={iniciarEdicionPerfil}>
                          <Pencil size={16} strokeWidth={2} />
                          <span>Editar contacto</span>
                        </button>
                      )}
                    </div>

                    {!editandoPerfil ? (
                      <div className="emergency-data-centered">
                        <div className="emergency-field">
                          <label>Nombre del contacto</label>
                          <span>{usuarioActivo.contactoNombre || "No registrado"}</span>
                        </div>
                        <div className="emergency-field">
                          <label>Teléfono</label>
                          <span>{usuarioActivo.contactoTelefono || "No registrado"}</span>
                        </div>
                        <div className="emergency-field">
                          <label>Parentesco</label>
                          <span>{usuarioActivo.contactoParentesco || "No registrado"}</span>
                        </div>
                      </div>
                    ) : (
                      <form onSubmit={guardarContactoEmergencia} className="edit-mode-form" style={{ marginTop: "12px" }}>
                        <div className="form-grid-three">
                          <div>
                            <label>Nombre del contacto</label>
                            <input
                              type="text"
                              value={tempPerfil.contactoNombre || ""}
                              onChange={(e) => setTempPerfil({ ...tempPerfil, contactoNombre: e.target.value })}
                              required
                            />
                          </div>
                          <div>
                            <label>Teléfono</label>
                            <input
                              type="text"
                              value={tempPerfil.contactoTelefono || ""}
                              onChange={(e) => setTempPerfil({ ...tempPerfil, contactoTelefono: e.target.value })}
                              required
                            />
                          </div>
                          <div>
                            <label>Parentesco</label>
                            <input
                              type="text"
                              value={tempPerfil.contactoParentesco || ""}
                              onChange={(e) => setTempPerfil({ ...tempPerfil, contactoParentesco: e.target.value })}
                              required
                            />
                          </div>
                        </div>

                        <div className="form-actions-bar" style={{ marginTop: "16px" }}>
                          <button type="submit" className="save-btn">Guardar contacto</button>
                          <button
                            type="button"
                            className="cancel-btn"
                            onClick={() => {
                              setEditandoPerfil(false);
                              setMensaje("");
                            }}
                          >
                            Cancelar
                          </button>
                        </div>
                      </form>
                    )}
                  </section>

                  <hr className="profile-divider" />

                  {/* 3. DATOS CLÍNICOS BÁSICOS (Solo lectura) */}
                  <section className="profile-section-block">
                    <div className="section-title-header">
                      <span className="green-circle-icon">
                        <HeartPulse size={21} strokeWidth={2} />
                      </span>
                      <h2>Datos Clínicos Básicos</h2>
                    </div>
                    <div className="profile-data-grid three-columns">
                      <div className="data-field">
                        <label>Alergias conocidas</label>
                        <span>{usuarioActivo.alergias}</span>
                      </div>
                      <div className="data-field">
                        <label>Enfermedades previas</label>
                        <span>{usuarioActivo.enfermedadesPrevias || "Ninguna"}</span>
                      </div>
                      <div className="data-field">
                        <label>Medicamentos habituales</label>
                        <span>{usuarioActivo.medicamentosHabituales || "Ninguno"}</span>
                      </div>
                      <div className="data-field">
                        <label>Grupo sanguíneo</label>
                        <span>{usuarioActivo.grupoSanguineo}</span>
                      </div>
                    </div>

                    <div className="info-banner-blue">
                      <span className="info-icon">ℹ</span>
                      <span>Si necesitas corregir tus datos personales o clínicos, por favor radica una solicitud administrativa en la sección <strong>Solicitudes</strong>.</span>
                    </div>
                  </section>
                </div>

                <div className="profile-footer-action">
                  <button className="back-to-home-btn" onClick={() => setSeccionPaciente("inicio")}>
                    ← Volver al inicio
                  </button>
                </div>
              </div>
            )}

            
            {/* SECCIÓN: REGISTRO DE SÍNTOMAS */}
            {seccionPaciente === "reportes" && (
              <div className="section-container-box symptom-registration-card">
                {/* ENCABEZADO REGISTRAR SÍNTOMAS */}
                <div className="symptom-header-banner">
                  {/* Ondas decorativas */}
                  <div className="symptom-header-wave" aria-hidden="true"></div>

                  {/* Contenido izquierdo */}
                  <div className="symptom-header-content">
                    <div className="symptom-icon-box">
                      <ChartNoAxesColumnIncreasing
                        size={34}
                        strokeWidth={2}
                      />
                    </div>

                    {/* Separador vertical */}
                    <div className="symptom-header-divider"></div>

                    <div className="symptom-header-text">
                      <h2>Registrar Síntomas</h2>
                      <p>
                        Selecciona el síntoma que presentas,
                        cuándo inició y califica su intensidad
                        en la escala clínica.
                      </p>
                      <div className="symptom-header-accent"></div>
                    </div>
                  </div>

                  {/* Ilustración decorativa */}
                  <div className="symptom-header-illustration" aria-hidden="true">
                    <img src="/estomago.png" alt="" />
                  </div>
                </div>

                <form onSubmit={registrarReporte} className="symptom-step-form">
                  {/* PASO 1: Selección de síntoma común u "Otros" */}
                  <div className="step-block">
                    <label className="step-label">
                      <span className="step-number">1</span> ¿Qué síntoma presentas? <span className="req-star">*</span>
                    </label>
                    {/* DESPLEGABLE DE TARJETAS CON ICONOS */}
                    <div className="symptom-dropdown">
                      <button
                        type="button"
                        className="symptom-dropdown-trigger"
                        aria-expanded={menuSintomasAbierto}
                        aria-controls="lista-sintomas"
                        onClick={() =>
                          setMenuSintomasAbierto((anterior) => !anterior)
                        }
                      >
                        <span>{sintomaSeleccionado}</span>
                        <ChevronDown
                          size={20}
                          className={menuSintomasAbierto ? "rotated" : ""}
                        />
                      </button>

                      {menuSintomasAbierto && (
                        <div
                          id="lista-sintomas"
                          className="symptom-dropdown-panel"
                        >
                          <div className="symptom-options-grid">
                            {sintomasComunes.map((item, index) => {
                              const seleccionado =
                                sintomaSeleccionado === item;

                              return (
                                <button
                                  key={item}
                                  type="button"
                                  className={`symptom-option-card ${
                                    seleccionado ? "selected" : ""
                                  }`}
                                  aria-pressed={seleccionado}
                                  onClick={() => {
                                    setSintomaSeleccionado(item);
                                    setMenuSintomasAbierto(false);

                                    if (item !== "Otros") {
                                      setSintomaOtro("");
                                    }
                                  }}
                                >
                                  <span className="symptom-option-icon">
                                    <img
                                      src={`/${index + 1}.png`}
                                      alt=""
                                      className="symptom-custom-image"
                                      loading="lazy"
                                    />
                                  </span>
                                  <span className="symptom-option-text">
                                    {item}
                                  </span>
                                  {seleccionado && (
                                    <span className="symptom-selected-check">
                                      ✓
                                    </span>
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Campo condicional si selecciona "Otros" */}
                    {sintomaSeleccionado === "Otros" && (
                      <div style={{ marginTop: "12px" }}>
                        <input
                          type="text"
                          className="custom-select-box"
                          placeholder="Escribe aquí el síntoma que presentas..."
                          value={sintomaOtro}
                          onChange={(e) => setSintomaOtro(e.target.value)}
                          required
                        />
                      </div>
                    )}
                  </div>

                  {/* PASO 2: Fecha de inicio */}
                  <div className="step-block">
                    <label className="step-label">
                      <span className="step-number">2</span> ¿Desde cuándo lo presentas? <span className="req-star">*</span>
                    </label>
                    <div className="datepicker-input-wrapper">
                      <span className="calendar-input-icon">
                        <CalendarDays size={19} strokeWidth={2} />
                      </span>
                      <input
                        type="date"
                        className="custom-date-picker"
                        value={duracion}
                        max={new Date().toISOString().split("T")[0]}
                        onChange={(e) => setDuracion(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  {/* PASO 3: ESCALA DE INTENSIDAD */}
                  <div className="step-block">
                    <label className="step-label">
                      <span className="step-number">3</span>
                      Nivel de intensidad del síntoma
                      <span className="req-star">*</span>
                    </label>
                    <p className="pain-scale-description">
                      Selecciona del 1 al 10 qué tan intenso es el síntoma
                      que estás experimentando.
                    </p>

                    <div className="pain-scale-grid pain-scale-gradient">
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => {
                        const colores = [
                          "#19A65B",
                          "#40B967",
                          "#75C969",
                          "#A6CF57",
                          "#D3C941",
                          "#E6AE36",
                          "#EA8D30",
                          "#E56835",
                          "#DB4939",
                          "#CB303A",
                        ];

                        const caritas = [
                          "🙂", "🙂",
                          "😐", "😐",
                          "😕", "😕",
                          "😣", "😣",
                          "😖", "😖",
                        ];

                        const seleccionado = intensidad === num;

                        return (
                          <button
                            key={num}
                            type="button"
                            className={`pain-scale-btn-gradient ${
                              seleccionado ? "selected" : ""
                            }`}
                            style={{
                              "--pain-color": colores[num - 1],
                            }}
                            onClick={() => setIntensidad(num)}
                            aria-label={`Intensidad ${num} de 10`}
                            aria-pressed={seleccionado}
                          >
                            <span className="pain-number">{num}</span>
                            <span className="pain-face" aria-hidden="true">
                              {caritas[num - 1]}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="pain-scale-legend">
                      <span>1 – Leve</span>
                      <span>5 – Moderado</span>
                      <span>10 – Severo</span>
                    </div>

                    <div className="pain-selected-value">
                      Intensidad seleccionada:
                      <strong> {intensidad} de 10</strong>
                    </div>
                  </div>

                  {/* Pie del formulario */}
                  <div className="symptom-form-footer">
                    <div className="info-notice-pill">
                      <span className="info-icon">ℹ</span> Tu reporte será enviado al equipo médico para su revisión.
                    </div>
                    <button
                      type="submit"
                      className="primary-submit-btn send-report-btn"
                    >
                      <Send size={18} strokeWidth={2} />
                      <span>Registrar reporte</span>
                    </button>
                  </div>
                </form>

                {mensaje && <p className="success-msg" style={{ marginTop: "16px" }}>{mensaje}</p>}

                <div className="reports-history-heading">
                  <div className="reports-history-icon">
                    <ClipboardList size={21} strokeWidth={2} />
                  </div>
                  <div>
                    <h3>Historial de reportes</h3>
                    <p>Consulta los síntomas registrados anteriormente.</p>
                  </div>
                </div>
                {reportes.length === 0 ? (
                  <p className="empty-text">No hay reportes de síntomas registrados todavía.</p>
                ) : (
                  <table className="reports-table">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Fecha</th>
                        <th>Detalle</th>
                        <th>Estado</th>
                      </tr>
                    </thead>
                    <tbody>
                      {reportes.map((rep, idx) => (
                        <tr key={idx}>
                          <td>{rep.id}</td>
                          <td>{rep.fecha}</td>
                          <td>{rep.sintoma}</td>
                          <td><span className="badge-status">{rep.estado}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            )}
            
          </main>
        </div>
      )}
    </div>
  );
}

export default App;