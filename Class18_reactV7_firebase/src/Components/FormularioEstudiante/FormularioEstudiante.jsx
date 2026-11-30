import React, { useState, useEffect } from 'react';
import { db } from "../../Firebase/config.js"
import { collection, query, where, getDocs } from "firebase/firestore";
import {
    Box,
    Paper,
    Typography,
    TextField,
    Button,
    MenuItem,
    Grid,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    IconButton,
    Chip,
    Tooltip,
    Snackbar,
    Alert,
    InputAdornment,
    Divider
} from '@mui/material';
import {
    PersonAdd as PersonAddIcon,
    Edit as EditIcon,
    Delete as DeleteIcon,
    Save as SaveIcon,
    Cancel as CancelIcon,
    Search as SearchIcon,
    School as SchoolIcon
} from '@mui/icons-material';
import './FormularioEstudiante.css';

const estadoInicialFormulario = {
    nombres: '',
    apellidos: '',
    sexo: '',
    edad: ''
};

// Datos de prueba iniciales



const datosIniciales = [
    // { id: 1, nombres: 'Laura Sofía', apellidos: 'Gómez Ríos', sexo: 'Femenino', edad: 20 },
    // { id: 2, nombres: 'Carlos Andrés', apellidos: 'Mendoza López', sexo: 'Masculino', edad: 22 },
    // { id: 3, nombres: 'Valeria', apellidos: 'Torres Castro', sexo: 'Femenino', edad: 19 }
];

const FormularioEstudiante = ({ estudianteSeleccionado = null, onGuardarExterno = null }) => {
    const [estudiantes, setEstudiantes] = useState(datosIniciales);
    const [formData, setFormData] = useState(estadoInicialFormulario);
    const [modoEdicion, setModoEdicion] = useState(false);
    const [idEditando, setIdEditando] = useState(null);
    const [busqueda, setBusqueda] = useState('');
    const [errores, setErrores] = useState({});
    const [alerta, setAlerta] = useState({ abierta: false, mensaje: '', tipo: 'success' });

    //---------------CARGAR LOS DATOS DESDE LA BASE DE DATOS ***************
    useEffect(() => {
        const getData = async () => {
            const q = query(collection(db, "Estudiante"));
            
            const querySnapshot = await getDocs(q);
            const arrayData=[];
            querySnapshot.forEach((doc) => {
                // doc.data() is never undefined for query doc snapshots
                arrayData.push({...doc.data(), id:doc.id,})             
            });
            setEstudiantes(arrayData);
            console.log(arrayData);
        }
        getData();
    }, [])
    //--------------------CARGAR LOS DATOS DESDE LA BASE DE DATOS ***************

    // Si se pasa un estudiante por props para precargar el formulario
    useEffect(() => {
        if (estudianteSeleccionado) {
            setFormData({
                nombres: estudianteSeleccionado.nombres || '',
                apellidos: estudianteSeleccionado.apellidos || '',
                sexo: estudianteSeleccionado.sexo?"Masculino":"Femenino" || '',
                edad: estudianteSeleccionado.edad || ''
            });
            setModoEdicion(true);
            setIdEditando(estudianteSeleccionado.id);
        }
    }, [estudianteSeleccionado]);

    const mostrarNotificacion = (mensaje, tipo = 'success') => {
        setAlerta({ abierta: true, mensaje, tipo });
    };

    const handleCerrarAlerta = () => {
        setAlerta({ ...alerta, abierta: false });
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });

        // Limpiar error del campo al escribir
        if (errores[name]) {
            setErrores({ ...errores, [name]: '' });
        }
    };

    const validarFormulario = () => {
        const nuevosErrores = {};
        if (!formData.nombres.trim()) nuevosErrores.nombres = 'Los nombres son obligatorios';
        if (!formData.apellidos.trim()) nuevosErrores.apellidos = 'Los apellidos son obligatorios';
        if (!formData.sexo) nuevosErrores.sexo = 'Seleccione el sexo';
        if (!formData.edad || formData.edad <= 0 || formData.edad > 120) {
            nuevosErrores.edad = 'Ingrese una edad válida (1 - 120)';
        }

        setErrores(nuevosErrores);
        return Object.keys(nuevosErrores).length === 0;
    };

    // CREATE & UPDATE
    const handleSubmit = (e) => {
        e.preventDefault();
        if (!validarFormulario()) return;

        const datosProcesados = {
            ...formData,
            nombres: formData.nombres.trim(),
            apellidos: formData.apellidos.trim(),
            edad: Number(formData.edad)
        };

        if (modoEdicion) {
            setEstudiantes((prev) =>
                prev.map((est) => (est.id === idEditando ? { ...datosProcesados, id: idEditando } : est))
            );
            mostrarNotificacion('Información del estudiante actualizada correctamente', 'info');
        } else {
            const nuevoEstudiante = {
                ...datosProcesados,
                id: Date.now()
            };
            setEstudiantes((prev) => [nuevoEstudiante, ...prev]);
            mostrarNotificacion('Estudiante registrado con éxito', 'success');
        }

        // Callback opcional por si conectas con una API REST / Backend
        if (onGuardarExterno) {
            onGuardarExterno(datosProcesados, modoEdicion ? idEditando : null);
        }

        limpiarFormulario();
    };

    // Cargar datos en el formulario para editar
    const handleEditar = (estudiante) => {
        setFormData({
            nombres: estudiante.nombres,
            apellidos: estudiante.apellidos,
            sexo: estudiante.sexo?"Masculino":"Femenino",
            edad: estudiante.edad
        });
        setModoEdicion(true);
        setIdEditando(estudiante.id);
        setErrores({});
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // DELETE
    const handleEliminar = (id) => {
        setEstudiantes((prev) => prev.filter((est) => est.id !== id));
        if (idEditando === id) limpiarFormulario();
        mostrarNotificacion('Estudiante eliminado del registro', 'warning');
    };

    const limpiarFormulario = () => {
        setFormData(estadoInicialFormulario);
        setModoEdicion(false);
        setIdEditando(null);
        setErrores({});
    };

    // Filtro de búsqueda (READ)
    const estudiantesFiltrados = estudiantes.filter(
        (est) =>
            est.nombres.toLowerCase().includes(busqueda.toLowerCase()) ||
            est.apellidos.toLowerCase().includes(busqueda.toLowerCase())
    );

    return (
        <Box className="contenedor-principal">
            {/* Tarjeta del Formulario */}
            <Paper elevation={0} className="tarjeta-formulario">
                <Box className="encabezado-seccion">
                    <Box className="icono-titulo">
                        <SchoolIcon color="primary" fontSize="large" />
                    </Box>
                    <Box>
                        <Typography variant="h5" className="titulo-principal">
                            {modoEdicion ? 'Editar Estudiante' : 'Registro de Estudiantes'}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            {modoEdicion
                                ? 'Modifica los datos seleccionados y guarda los cambios'
                                : 'Completa la información para agregar un nuevo estudiante al sistema'}
                        </Typography>
                    </Box>
                </Box>

                <Divider sx={{ my: 2.5 }} />

                <form onSubmit={handleSubmit} noValidate>
                    <Grid container spacing={2.5}>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                label="Nombres"
                                name="nombres"
                                value={formData.nombres}
                                onChange={handleChange}
                                error={Boolean(errores.nombres)}
                                helperText={errores.nombres}
                                placeholder="Ej. Juan Carlos"
                                variant="outlined"
                            />
                        </Grid>

                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                label="Apellidos"
                                name="apellidos"
                                value={formData.apellidos}
                                onChange={handleChange}
                                error={Boolean(errores.apellidos)}
                                helperText={errores.apellidos}
                                placeholder="Ej. Pérez Gómez"
                                variant="outlined"
                            />
                        </Grid>

                        <Grid item xs={12} sm={6}>
                            <TextField
                                select
                                fullWidth
                                label="Sexo"
                                name="sexo"
                                value={formData.sexo?"Masculino":"Femenino"}
                                onChange={handleChange}
                                error={Boolean(errores.sexo?"Masculino":"Femenino")}
                                helperText={errores.sexo?"Masculino":"Femenino"}
                                variant="outlined"
                            >
                                <MenuItem value="Femenino">Femenino</MenuItem>
                                <MenuItem value="Masculino">Masculino</MenuItem>
                                <MenuItem value="Otro">Otro</MenuItem>
                            </TextField>
                        </Grid>

                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                type="number"
                                label="Edad"
                                name="edad"
                                value={formData.edad}
                                onChange={handleChange}
                                error={Boolean(errores.edad)}
                                helperText={errores.edad}
                                inputProps={{ min: 1, max: 120 }}
                                placeholder="Ej. 21"
                                variant="outlined"
                            />
                        </Grid>

                        <Grid item xs={12} className="contenedor-botones">
                            {modoEdicion && (
                                <Button
                                    variant="outlined"
                                    color="inherit"
                                    startIcon={<CancelIcon />}
                                    onClick={limpiarFormulario}
                                    className="boton-accion"
                                >
                                    Cancelar
                                </Button>
                            )}
                            <Button
                                type="submit"
                                variant="contained"
                                color={modoEdicion ? 'secondary' : 'primary'}
                                startIcon={modoEdicion ? <SaveIcon /> : <PersonAddIcon />}
                                className="boton-accion"
                                disableElevation
                            >
                                {modoEdicion ? 'Actualizar Datos' : 'Registrar Estudiante'}
                            </Button>
                        </Grid>
                    </Grid>
                </form>
            </Paper>

            {/* Tarjeta de Listado (CRUD - Read/Update/Delete) */}
            <Paper elevation={0} className="tarjeta-tabla">
                <Box className="barra-superior-tabla">
                    <Typography variant="h6" className="titulo-tabla">
                        Listado de Estudiantes ({estudiantesFiltrados.length})
                    </Typography>

                    <TextField
                        size="small"
                        placeholder="Buscar por nombre o apellido..."
                        value={busqueda}
                        onChange={(e) => setBusqueda(e.target.value)}
                        className="campo-busqueda"
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon fontSize="small" color="action" />
                                </InputAdornment>
                            )
                        }}
                    />
                </Box>

                <TableContainer className="contenedor-scroll-tabla">
                    <Table>
                        <TableHead className="cabecera-tabla">
                            <TableRow>
                                <TableCell>Nombres</TableCell>
                                <TableCell>Apellidos</TableCell>
                                <TableCell align="center">Sexo</TableCell>
                                <TableCell align="center">Edad</TableCell>
                                <TableCell align="right">Acciones</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {estudiantesFiltrados.length > 0 ? (
                                estudiantesFiltrados.map((estudiante) => (
                                    <TableRow
                                        key={estudiante.id}
                                        hover
                                        selected={idEditando === estudiante.id}
                                        className="fila-estudiante"
                                    >
                                        <TableCell sx={{ fontWeight: 500 }}>{estudiante.nombres}</TableCell>
                                        <TableCell>{estudiante.apellidos}</TableCell>
                                        <TableCell align="center">
                                            <Chip
                                                label={estudiante.sexo}
                                                size="small"
                                                color={
                                                    estudiante.sexo === 'Femenino'
                                                        ? 'secondary'
                                                        : estudiante.sexo === 'Masculino'
                                                            ? 'primary'
                                                            : 'default'
                                                }
                                                variant="outlined"
                                            />
                                        </TableCell>
                                        <TableCell align="center">{estudiante.edad} años</TableCell>
                                        <TableCell align="right">
                                            <Tooltip title="Cargar en formulario para editar">
                                                <IconButton
                                                    color="primary"
                                                    size="small"
                                                    onClick={() => handleEditar(estudiante)}
                                                >
                                                    <EditIcon fontSize="small" />
                                                </IconButton>
                                            </Tooltip>
                                            <Tooltip title="Eliminar estudiante">
                                                <IconButton
                                                    color="error"
                                                    size="small"
                                                    onClick={() => handleEliminar(estudiante.id)}
                                                >
                                                    <DeleteIcon fontSize="small" />
                                                </IconButton>
                                            </Tooltip>
                                        </TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={5} align="center" sx={{ py: 4, color: 'text.secondary' }}>
                                        No se encontraron estudiantes registrados.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Paper>

            {/* Notificaciones flotantes */}
            <Snackbar
                open={alerta.abierta}
                autoHideDuration={3500}
                onClose={handleCerrarAlerta}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            >
                <Alert onClose={handleCerrarAlerta} severity={alerta.tipo} variant="filled">
                    {alerta.mensaje}
                </Alert>
            </Snackbar>
        </Box>
    );
};

export default FormularioEstudiante;