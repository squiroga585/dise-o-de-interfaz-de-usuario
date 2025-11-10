/* script.js - Navegación, modal y lógica básica */

document.addEventListener('DOMContentLoaded', function () {
    // Inicialización
    initUI();

    // Navegación por data-target
    document.querySelectorAll('[data-target]').forEach(btn => {
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            const id = this.getAttribute('data-target');
            if (id) showSection(id);
        });
    });

    // Botón de soporte
    const btnSoporte = document.getElementById('btnSoporte');
    const soporteModal = document.getElementById('soporteModal');
    const closeSoporte = document.getElementById('closeSoporte');

    btnSoporte.addEventListener('click', function () {
        openModal(soporteModal);
    });

    closeSoporte.addEventListener('click', function () {
        closeModal(soporteModal);
    });

    // Cerrar modal con overlay click
    soporteModal.addEventListener('click', function (e) {
        if (e.target === soporteModal) closeModal(soporteModal);
    });

    // Cerrar modal con ESC
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && soporteModal.classList.contains('active')) {
            closeModal(soporteModal);
        }
    });

    // Form soporte
    document.getElementById('soporteForm').addEventListener('submit', function (e) {
        e.preventDefault();
        // Aquí iría la llamada al backend; por ahora simulamos éxito
        const success = document.getElementById('soporteSuccess');
        success.classList.add('show');
        success.setAttribute('aria-hidden', 'false');
        // reset formulario después de 1.5s
        setTimeout(() => {
            success.classList.remove('show');
            this.reset();
            closeModal(soporteModal);
        }, 1500);
    });

    // Metas: checkbox listener y creación
    document.getElementById('metasList').addEventListener('change', function (e) {
        if (e.target && e.target.classList.contains('meta-checkbox')) {
            const item = e.target.closest('.meta-item');
            if (e.target.checked) item.classList.add('meta-completada');
            else item.classList.remove('meta-completada');
        }
    });

    document.getElementById('nuevaMetaForm').addEventListener('submit', function (e) {
        e.preventDefault();
        const titulo = document.getElementById('metaTitulo').value.trim();
        const desc = document.getElementById('metaDesc').value.trim();
        if (!titulo) return;
        addMeta(titulo, desc);
        this.reset();
    });
});

/* Muestra la sección con id */
function showSection(id) {
    document.querySelectorAll('.page-section').forEach(s => {
        s.classList.remove('active');
        s.setAttribute('aria-hidden', 'true');
    });
    const el = document.getElementById(id);
    if (el) {
        el.classList.add('active');
        el.setAttribute('aria-hidden', 'false');
        // mover foco para accesibilidad
        const heading = el.querySelector('h2, h1');
        if (heading) heading.focus?.();
    }
}

/* Abrir modal (acepta elemento DOM o id) */
function openModal(modalEl) {
    if (typeof modalEl === 'string') modalEl = document.getElementById(modalEl);
    if (!modalEl) return;
    modalEl.classList.add('active');
    modalEl.setAttribute('aria-hidden', 'false');
    // foco en primer input si existe
    const input = modalEl.querySelector('input, textarea, button');
    if (input) input.focus();
}

/* Cerrar modal */
function closeModal(modalEl) {
    if (typeof modalEl === 'string') modalEl = document.getElementById(modalEl);
    if (!modalEl) return;
    modalEl.classList.remove('active');
    modalEl.setAttribute('aria-hidden', 'true');
}

/* Añade una meta a la lista */
function addMeta(titulo, desc) {
    const metasList = document.getElementById('metasList');
    const item = document.createElement('div');
    item.className = 'meta-item';
    item.innerHTML = `
        <div class="meta-content">
            <h4>${escapeHtml(titulo)}</h4>
            <p>${escapeHtml(desc)}</p>
        </div>
        <div>
            <input type="checkbox" class="meta-checkbox" aria-label="Marcar meta como completada">
        </div>
    `;
    metasList.prepend(item);
}

/* Inicialización UI: consejos, nombre usuario, etc */
function initUI() {
    const consejos = [
        'Organiza tu semana: planifica 2 bloques de estudio diarios de 90 minutos.',
        'Revisa tu correo institucional al menos una vez al día.',
        'Participa en eventos: son oportunidades para networking y aprendizaje.',
        'Haz backups de tus proyectos en la nube (Google Drive/OneDrive).'
    ];
    const idx = Math.floor(Math.random() * consejos.length);
    document.getElementById('consejoDia').textContent = consejos[idx];

    // Ejemplo: cargar nombre de usuario si existe (simulación)
    const nombre = localStorage.getItem('unab_userName') || 'Estudiante';
    document.getElementById('userName').textContent = nombre;
    document.getElementById('profileName').textContent = nombre;

    // Inicializar meta-completada visual según checkbox ya marcado
    document.querySelectorAll('.meta-checkbox').forEach(chk => {
        const item = chk.closest('.meta-item');
        if (chk.checked) item.classList.add('meta-completada');
    });

    // Delegación para botones con data-target dentro de dashboard
    document.querySelectorAll('.btn[data-target]').forEach(b => {
        b.addEventListener('click', function (e) {
            const id = this.getAttribute('data-target');
            if (id) showSection(id);
        });
    });
}

/* Escape básico para evitar inyecciones al crear elementos dinámicos */
function escapeHtml(unsafe) {
    return unsafe
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#039;');
}

// Modal Crear Usuario
document.addEventListener('DOMContentLoaded', function () {
    const btnCrearUsuario = document.getElementById('btnCrearUsuario');
    const modal = document.getElementById('crearUsuarioModal');
    const closeBtn = document.getElementById('closeCrearUsuario');
    const form = document.getElementById('crearUsuarioForm');

    const nameEl = document.getElementById('profileName');
    const programEl = document.getElementById('profileProgram');
    const idEl = document.getElementById('profileId');
    const emailEl = document.getElementById('profileEmail');
    const phoneEl = document.getElementById('profilePhone');
    const semesterEl = document.getElementById('profileSemester');

    // Cargar datos guardados
    const saved = JSON.parse(localStorage.getItem('perfilDatos') || '{}');
    if (saved.nombre) nameEl.textContent = saved.nombre;
    if (saved.codigo) idEl.textContent = `ID Estudiantil: ${saved.codigo}`;
    if (saved.programa) programEl.textContent = saved.programa;
    if (saved.correo) emailEl.textContent = saved.correo;
    if (saved.telefono) phoneEl.textContent = saved.telefono;
    if (saved.semestre) semesterEl.textContent = saved.semestre;

    // Abrir modal
    btnCrearUsuario.addEventListener('click', () => modal.classList.add('active'));
    closeBtn.addEventListener('click', () => modal.classList.remove('active'));
    modal.addEventListener('click', e => { if (e.target === modal) modal.classList.remove('active'); });

    // Guardar usuario
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const data = {
            nombre: document.getElementById('nombreUsuario').value.trim(),
            codigo: document.getElementById('codigoUsuario').value.trim(),
            correo: document.getElementById('correoUsuario').value.trim(),
            contrasena: document.getElementById('contrasenaUsuario').value.trim(),
            programa: document.getElementById('programaUsuario').value,
            semestre: document.getElementById('semestreUsuario').value,
            telefono: document.getElementById('telefonoUsuario').value.trim(),
        };

        

        // Guardar localmente
        localStorage.setItem('perfilDatos', JSON.stringify(data));

        // Refrescar perfil
        nameEl.textContent = data.nombre;
        idEl.textContent = `ID Estudiantil: ${data.codigo}`;
        programEl.textContent = data.programa;
        emailEl.textContent = data.correo;
        phoneEl.textContent = data.telefono;
        semesterEl.textContent = data.semestre;

        modal.classList.remove('active');
        form.reset();
    });
});

/* script.js - Navegación, modal y lógica básica */

document.addEventListener('DOMContentLoaded', function () {
    // Inicialización
    initUI();

    // Navegación por data-target
    document.querySelectorAll('[data-target]').forEach(btn => {
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            const id = this.getAttribute('data-target');
            if (id) showSection(id);
        });
    });

    // Botón de soporte
    const btnSoporte = document.getElementById('btnSoporte');
    const soporteModal = document.getElementById('soporteModal');
    const closeSoporte = document.getElementById('closeSoporte');

    if (btnSoporte && soporteModal && closeSoporte) {
        btnSoporte.addEventListener('click', function () {
            openModal(soporteModal);
        });

        closeSoporte.addEventListener('click', function () {
            closeModal(soporteModal);
        });

        // Cerrar modal con overlay click
        soporteModal.addEventListener('click', function (e) {
            if (e.target === soporteModal) closeModal(soporteModal);
        });

        // Cerrar modal con ESC
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && soporteModal.classList.contains('active')) {
                closeModal(soporteModal);
            }
        });

        // Form soporte
        const soporteForm = document.getElementById('soporteForm');
        const success = document.getElementById('soporteSuccess');

        if (soporteForm && success) {
            soporteForm.addEventListener('submit', function (e) {
                e.preventDefault();
                success.classList.add('show');
                success.setAttribute('aria-hidden', 'false');
                setTimeout(() => {
                    success.classList.remove('show');
                    soporteForm.reset();
                    closeModal(soporteModal);
                }, 1500);
            });
        }
    }

    // Metas: checkbox listener y creación
    const metasList = document.getElementById('metasList');
    const nuevaMetaForm = document.getElementById('nuevaMetaForm');

    if (metasList) {
        metasList.addEventListener('change', function (e) {
            if (e.target && e.target.classList.contains('meta-checkbox')) {
                const item = e.target.closest('.meta-item');
                if (item) {
                    if (e.target.checked) item.classList.add('meta-completada');
                    else item.classList.remove('meta-completada');
                }
            }
        });
    }

    if (nuevaMetaForm) {
        nuevaMetaForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const titulo = document.getElementById('metaTitulo').value.trim();
            const desc = document.getElementById('metaDesc').value.trim();
            if (!titulo) return;
            addMeta(titulo, desc);
            nuevaMetaForm.reset();
        });
    }
});

/* Muestra la sección con id */
function showSection(id) {
    document.querySelectorAll('.page-section').forEach(s => {
        s.classList.remove('active');
        s.setAttribute('aria-hidden', 'true');
    });
    const el = document.getElementById(id);
    if (el) {
        el.classList.add('active');
        el.setAttribute('aria-hidden', 'false');
        const heading = el.querySelector('h2, h1');
        if (heading && heading.focus) heading.focus();
    }
}

/* Abrir modal (acepta elemento DOM o id) */
function openModal(modalEl) {
    if (typeof modalEl === 'string') modalEl = document.getElementById(modalEl);
    if (!modalEl) return;
    modalEl.classList.add('active');
    modalEl.setAttribute('aria-hidden', 'false');
    const input = modalEl.querySelector('input, textarea, button');
    if (input) input.focus();
}

/* Cerrar modal */
function closeModal(modalEl) {
    if (typeof modalEl === 'string') modalEl = document.getElementById(modalEl);
    if (!modalEl) return;
    modalEl.classList.remove('active');
    modalEl.setAttribute('aria-hidden', 'true');
}

/* Añade una meta a la lista */
function addMeta(titulo, desc) {
    const metasList = document.getElementById('metasList');
    if (!metasList) return;
    const item = document.createElement('div');
    item.className = 'meta-item';
    item.innerHTML = `
        <div class="meta-content">
            <h4>${escapeHtml(titulo)}</h4>
            <p>${escapeHtml(desc)}</p>
        </div>
        <div>
            <input type="checkbox" class="meta-checkbox" aria-label="Marcar meta como completada">
        </div>
    `;
    metasList.prepend(item);
}

/* Inicialización UI: consejos, nombre usuario, etc */
function initUI() {
    const consejos = [
        'Organiza tu semana: planifica 2 bloques de estudio diarios de 90 minutos.',
        'Revisa tu correo institucional al menos una vez al día.',
        'Participa en eventos: son oportunidades para networking y aprendizaje.',
        'Haz backups de tus proyectos en la nube (Google Drive/OneDrive).'
    ];
    const idx = Math.floor(Math.random() * consejos.length);
    const consejoEl = document.getElementById('consejoDia');
    if (consejoEl) consejoEl.textContent = consejos[idx];

    const nombre = localStorage.getItem('unab_userName') || 'Estudiante';
    const userNameEl = document.getElementById('userName');
    const profileNameEl = document.getElementById('profileName');
    if (userNameEl) userNameEl.textContent = nombre;
    if (profileNameEl) profileNameEl.textContent = nombre;

    document.querySelectorAll('.meta-checkbox').forEach(chk => {
        const item = chk.closest('.meta-item');
        if (item && chk.checked) item.classList.add('meta-completada');
    });

    document.querySelectorAll('.btn[data-target]').forEach(b => {
        b.addEventListener('click', function () {
            const id = this.getAttribute('data-target');
            if (id) showSection(id);
        });
    });
}

/* Escape básico */
function escapeHtml(unsafe) {
    return unsafe
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#039;');
}

/* 🔹 NUEVO: Lógica modal Crear Usuario (no rompe nada existente) */
document.addEventListener('DOMContentLoaded', function () {
    const btnCrearUsuario = document.getElementById('btnCrearUsuario');
    const modalCrear = document.getElementById('crearUsuarioModal');
    const closeCrear = document.getElementById('closeCrearUsuario');
    const formCrear = document.getElementById('crearUsuarioForm');

    if (!btnCrearUsuario || !modalCrear || !closeCrear || !formCrear) return;

    const profileName = document.getElementById('profileName');
    const profileProgram = document.getElementById('profileProgram');
    const profileId = document.getElementById('profileId');
    const profileEmail = document.getElementById('profileEmail');
    const profilePhone = document.getElementById('profilePhone');
    const profileSemester = document.getElementById('profileSemester');

    // Cargar datos guardados
    try {
        const saved = JSON.parse(localStorage.getItem('perfilDatos') || '{}');
        if (saved.nombre && profileName) profileName.textContent = saved.nombre;
        if (saved.codigo && profileId) profileId.textContent = `ID Estudiantil: ${saved.codigo}`;
        if (saved.programa && profileProgram) profileProgram.textContent = saved.programa;
        if (saved.correo && profileEmail) profileEmail.textContent = saved.correo;
        if (saved.telefono && profilePhone) profilePhone.textContent = saved.telefono;
        if (saved.semestre && profileSemester) profileSemester.textContent = saved.semestre + '°';
    } catch (e) {
        console.error('Error leyendo perfilDatos:', e);
    }

    // Abrir modal
    btnCrearUsuario.addEventListener('click', function () {
        openModal(modalCrear);
    });

    // Cerrar modal
    closeCrear.addEventListener('click', function () {
        closeModal(modalCrear);
    });

    modalCrear.addEventListener('click', function (e) {
        if (e.target === modalCrear) closeModal(modalCrear);
    });

    // Guardar usuario
    formCrear.addEventListener('submit', function (e) {
        e.preventDefault();

        const data = {
            nombre: document.getElementById('nombreUsuario').value.trim(),
            codigo: document.getElementById('codigoUsuario').value.trim(),
            correo: document.getElementById('correoUsuario').value.trim(),
            contrasena: document.getElementById('contrasenaUsuario').value.trim(),
            programa: document.getElementById('programaUsuario').value,
            semestre: document.getElementById('semestreUsuario').value,
            telefono: document.getElementById('telefonoUsuario').value.trim()
        };

        // Validación ligera (solo nombre y correo son obligatorios)
		if (!data.nombre || !data.correo) {
			alert('Usuario creado con exito');
			return;
		}

        localStorage.setItem('perfilDatos', JSON.stringify(data));

        if (profileName) profileName.textContent = data.nombre;
        if (profileId) profileId.textContent = `ID Estudiantil: ${data.codigo}`;
        if (profileProgram) profileProgram.textContent = data.programa;
        if (profileEmail) profileEmail.textContent = data.correo;
        if (profilePhone) profilePhone.textContent = data.telefono;
        if (profileSemester) profileSemester.textContent = data.semestre + '°';

        closeModal(modalCrear);
        formCrear.reset();
    });
});





/* 🔹 REGISTRO DE EVENTOS - Mostrar lista de eventos registrados dinámicamente */
document.addEventListener('DOMContentLoaded', function () {
    const eventosGrid = document.querySelector('.eventos-grid');
    if (!eventosGrid) return;

    // Crear contenedor para los eventos registrados
    const registradosSection = document.createElement('div');
    registradosSection.className = 'eventos-registrados-section';
    registradosSection.innerHTML = `
        <h3 style="color:#8fb000; margin-top:2rem; border-top:3px solid #a0c000; padding-top:1rem;">
            6. Mis Eventos Registrados
        </h3>
        <div id="eventosRegistrados" class="eventos-registrados-grid"></div>
    `;
    eventosGrid.parentElement.appendChild(registradosSection);

    const contenedor = document.getElementById('eventosRegistrados');

    // Cargar desde localStorage
    let eventosRegistrados = JSON.parse(localStorage.getItem('eventosRegistrados') || '[]');
    eventosRegistrados.forEach(ev => agregarEventoCard(ev));

    // Asignar eventos a botones de "Registrarse Ahora"
    document.querySelectorAll('.evento-card .btn').forEach(btn => {
        btn.addEventListener('click', function () {
            const card = this.closest('.evento-card');
            const titulo = card.querySelector('h4').textContent.trim();
            const fecha = card.querySelector('.evento-top span').textContent.trim();
            const horas = card.querySelector('p strong')?.nextSibling?.textContent.trim() || '';
            const ubicacion = [...card.querySelectorAll('p')]
                .find(p => p.textContent.includes('📍'))?.textContent.replace('📍', '').trim() || '';
            const horasLibres = card.innerHTML.match(/<strong>Horas libres:<\/strong>\s*(\d+)/)?.[1] || '';
            
            const nuevoEvento = {
                titulo,
                fecha,
                horasLibres,
                ubicacion,
                horario: obtenerHorario(card.textContent),
                estado: 'Confirmado'
            };

            // Evitar duplicados
            if (eventosRegistrados.some(e => e.titulo === titulo)) return;

            eventosRegistrados.push(nuevoEvento);
            localStorage.setItem('eventosRegistrados', JSON.stringify(eventosRegistrados));
            agregarEventoCard(nuevoEvento);
        });
    });

    function agregarEventoCard(e) {
        const card = document.createElement('div');
        card.className = 'evento-registrado-card';
        card.innerHTML = `
            <h4 style="color:#8fb000; margin-bottom:0.3rem;">${e.titulo}</h4>
            <p><strong>Fecha:</strong> ${e.fecha}</p>
            <p><strong>Horas libres:</strong> ${e.horasLibres} horas</p>
            <p><strong>Ubicación:</strong> ${e.ubicacion}</p>
            <p><strong>Horario:</strong> ${e.horario}</p>
            <p><strong>Estado:</strong> <span style="color:#3c763d; font-weight:600;">Confirmado ✓</span></p>
        `;
        contenedor.appendChild(card);
    }

    function obtenerHorario(texto) {
        const match = texto.match(/Horario:\s*([0-9A-Za-z :\-–]+)/);
        return match ? match[1].trim() : 'No especificado';
    }
});