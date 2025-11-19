# 📋 Sistema de Gestión de Taller Mecánico - Documentación Técnica Completa

## 🎯 Resumen Ejecutivo

Sistema integral para la gestión de ingresos de vehículos en talleres mecánicos profesionales, con seguimiento completo desde la recepción hasta la entrega. Incluye administración de clientes, vehículos, diagnósticos, reparaciones, inventario, presupuestos y facturación.

---

## 1️⃣ ESPECIFICACIÓN DEL FORMULARIO (UI)

### Arquitectura del Formulario

El formulario está organizado en **4 secciones principales** mediante tabs:

#### **Sección 1: Datos del Cliente**
- **Campos obligatorios:** Nombre, Teléfono
- **Campos opcionales:** Apellido, Email, Teléfono secundario, Dirección, Ciudad, Código postal, Tipo de documento, Número de documento, Notas

#### **Sección 2: Datos del Vehículo**
- **Campos obligatorios:** Marca, Modelo, Patente
- **Campos opcionales:** Año, VIN, Color, Tipo de vehículo, Tipo de combustible, Transmisión, Kilometraje, Número de motor, Número de chasis, Cilindrada, Categoría, Póliza de seguro, Compañía de seguro, Vencimiento de seguro, Notas

#### **Sección 3: Datos de Ingreso**
- **Campos obligatorios:** Fecha de ingreso, Hora de ingreso
- **Campos opcionales:** Kilometraje actual, Nivel de combustible, Prioridad, Motivo de ingreso, Diagnóstico inicial, Observaciones, Ubicación en taller, Responsable, Días estimados, Costo estimado, Ítems personales, Condición exterior
- **Campos condicionales:** Si "Necesita remolque" = true → "Fecha de remolque" obligatorio
- **Flags:** Necesita remolque, Trabajo en garantía

#### **Sección 4: Checklist de Recepción**
- Herramientas y accesorios (Gato, Llave de ruedas, Rueda de auxilio, Triángulos, Matafuego, Botiquín, Documentación)
- Funcionalidades (Radio, Aire acondicionado, Luces, Limpiaparabrisas)
- Estado físico (Espejos, Tapizado, Abolladuras, Rayones)

### Layout Responsive

**Desktop (>1024px):**
- Grid de 2 columnas para campos
- Tabs horizontales
- Vista amplia del formulario

**Tablet (768px-1024px):**
- Grid de 2 columnas
- Tabs compactos
- Mantiene estructura similar a desktop

**Móvil (<768px):**
- Grid de 1 columna
- Tabs colapsables
- Campos apilados verticalmente

### Controles UI Recomendados

- **Select con búsqueda:** Marca de vehículos, modelos
- **Datepickers:** Fechas de ingreso, remolque, vencimientos
- **File upload con preview:** Fotos del vehículo, documentos
- **Multi-select:** Trabajos a realizar, repuestos necesarios
- **Rich text:** Observaciones, diagnóstico
- **Máscaras de entrada:** Patente (AAA000 / AA000AA), teléfono, documentos

---

## 2️⃣ CAMPOS RECOMENDADOS - LISTA CANONICAL MAESTRA

### Tabla de Campos Completa (80+ campos)

| # | Campo | Tipo | Tabla | Obligatorio | Validación | Ejemplo | Notas de Uso |
|---|-------|------|-------|-------------|------------|---------|--------------|
| 1 | cliente_nombre | VARCHAR(100) | clients | ✅ | 2-100 chars | Juan | Nombre del propietario |
| 2 | cliente_apellido | VARCHAR(100) | clients | ❌ | 2-100 chars | Pérez | Apellido del propietario |
| 3 | cliente_email | VARCHAR(255) | clients | ❌ | email válido | juan@email.com | Para notificaciones |
| 4 | cliente_telefono | VARCHAR(20) | clients | ✅ | formato tel | +54-11-1234-5678 | Contacto principal |
| 5 | cliente_telefono_secundario | VARCHAR(20) | clients | ❌ | formato tel | +54-11-8765-4321 | Contacto alternativo |
| 6 | cliente_direccion | VARCHAR(255) | clients | ❌ | - | Av. Corrientes 1234 | Dirección completa |
| 7 | cliente_ciudad | VARCHAR(100) | clients | ❌ | - | Buenos Aires | Ciudad de residencia |
| 8 | cliente_provincia | VARCHAR(100) | clients | ❌ | - | CABA | Provincia/Estado |
| 9 | cliente_codigo_postal | VARCHAR(20) | clients | ❌ | - | C1043 | Código postal |
| 10 | cliente_pais | VARCHAR(100) | clients | ❌ | - | Argentina | País |
| 11 | cliente_tipo_documento | ENUM | clients | ❌ | DNI/CUIT/Pasaporte | DNI | Tipo de identificación |
| 12 | cliente_numero_documento | VARCHAR(50) | clients | ❌ | - | 12345678 | Número de documento |
| 13 | cliente_fecha_nacimiento | DATE | clients | ❌ | fecha válida | 1990-01-15 | Para seguros |
| 14 | cliente_notas | TEXT | clients | ❌ | - | Cliente frecuente | Observaciones |
| 15 | cliente_descuento | DECIMAL(5,2) | clients | ❌ | 0-100 | 10.00 | % de descuento |
| 16 | cliente_vip | BOOLEAN | clients | ❌ | - | true | Cliente prioritario |
| 17 | vehiculo_marca | VARCHAR(50) | vehicles | ✅ | - | Toyota | Fabricante |
| 18 | vehiculo_modelo | VARCHAR(100) | vehicles | ✅ | - | Corolla | Modelo específico |
| 19 | vehiculo_año | INTEGER | vehicles | ❌ | 1900-2100 | 2020 | Año de fabricación |
| 20 | vehiculo_patente | VARCHAR(20) | vehicles | ✅ | único | ABC123 | Identificador único |
| 21 | vehiculo_vin | VARCHAR(17) | vehicles | ❌ | 17 chars | 1HGBH41JXMN109186 | Número de chasis |
| 22 | vehiculo_color | VARCHAR(50) | vehicles | ❌ | - | Blanco | Color exterior |
| 23 | vehiculo_tipo | ENUM | vehicles | ❌ | auto/moto/camión | automóvil | Categoría |
| 24 | vehiculo_combustible | ENUM | vehicles | ❌ | nafta/diesel/gnc | nafta | Tipo de combustible |
| 25 | vehiculo_transmision | ENUM | vehicles | ❌ | manual/auto | manual | Tipo de caja |
| 26 | vehiculo_kilometraje | INTEGER | vehicles | ❌ | >= 0 | 50000 | Km totales |
| 27 | vehiculo_numero_motor | VARCHAR(50) | vehicles | ❌ | - | ABC123456 | Número de motor |
| 28 | vehiculo_cilindrada | VARCHAR(20) | vehicles | ❌ | - | 1.6L | Capacidad motor |
| 29 | vehiculo_potencia | VARCHAR(20) | vehicles | ❌ | - | 120 HP | Potencia |
| 30 | vehiculo_peso | INTEGER | vehicles | ❌ | kg | 1200 | Peso del vehículo |
| 31 | vehiculo_capacidad_tanque | INTEGER | vehicles | ❌ | litros | 50 | Capacidad combustible |
| 32 | vehiculo_categoria | VARCHAR(50) | vehicles | ❌ | - | Sedán | Categoría |
| 33 | vehiculo_uso | ENUM | vehicles | ❌ | particular/comercial | particular | Tipo de uso |
| 34 | vehiculo_poliza_seguro | VARCHAR(50) | vehicles | ❌ | - | POL-123456 | Número de póliza |
| 35 | vehiculo_compañia_seguro | VARCHAR(100) | vehicles | ❌ | - | Seguros XYZ | Aseguradora |
| 36 | vehiculo_vencimiento_seguro | DATE | vehicles | ❌ | fecha futura | 2025-12-31 | Venc. de seguro |
| 37 | vehiculo_vencimiento_vtv | DATE | vehicles | ❌ | fecha futura | 2025-06-30 | Venc. verificación |
| 38 | vehiculo_vencimiento_patente | DATE | vehicles | ❌ | fecha futura | 2025-03-31 | Venc. patente |
| 39 | vehiculo_notas | TEXT | vehicles | ❌ | - | Modificaciones | Observaciones |
| 40 | admision_numero_orden | VARCHAR(20) | admissions | ✅ | único | ORD-2025001 | Número de orden |
| 41 | admision_fecha_ingreso | DATE | admissions | ✅ | fecha válida | 2025-01-15 | Fecha de ingreso |
| 42 | admision_hora_ingreso | TIME | admissions | ✅ | hora válida | 14:30:00 | Hora de ingreso |
| 43 | admision_kilometraje | INTEGER | admissions | ❌ | >= 0 | 51000 | Km al ingresar |
| 44 | admision_nivel_combustible | ENUM | admissions | ❌ | vacío/1/4/1/2/3/4/lleno | 1/2 | Nivel de tanque |
| 45 | admision_prioridad | ENUM | admissions | ❌ | baja/media/alta/urgente | media | Prioridad |
| 46 | admision_estado | ENUM | admissions | ✅ | pendiente/diagnóstico/etc | pendiente | Estado actual |
| 47 | admision_motivo_ingreso | TEXT | admissions | ❌ | - | Ruido en motor | Motivo principal |
| 48 | admision_diagnostico_inicial | TEXT | admissions | ❌ | - | Posible problema | Primer diagnóstico |
| 49 | admision_diagnostico_final | TEXT | admissions | ❌ | - | Falla confirmada | Diagnóstico final |
| 50 | admision_observaciones | TEXT | admissions | ❌ | - | Cliente apurado | Notas generales |
| 51 | admision_necesita_remolque | BOOLEAN | admissions | ❌ | - | false | Requiere grúa |
| 52 | admision_fecha_remolque | DATETIME | admissions | ❌ | si remolque=true | 2025-01-15 10:00 | Fecha de grúa |
| 53 | admision_ubicacion_taller | VARCHAR(50) | admissions | ❌ | - | Bahía 3 | Ubicación física |
| 54 | admision_responsable | VARCHAR(100) | admissions | ❌ | - | Carlos Méndez | Mecánico asignado |
| 55 | admision_fecha_inicio | DATETIME | admissions | ❌ | - | 2025-01-16 08:00 | Inicio de trabajo |
| 56 | admision_fecha_fin_estimada | DATE | admissions | ❌ | >= fecha_inicio | 2025-01-20 | Fin estimado |
| 57 | admision_fecha_fin_real | DATETIME | admissions | ❌ | - | 2025-01-19 17:00 | Fin real |
| 58 | admision_estimado_dias | INTEGER | admissions | ❌ | > 0 | 3 | Días estimados |
| 59 | admision_estimado_costo | DECIMAL(10,2) | admissions | ❌ | >= 0 | 15000.00 | Costo estimado |
| 60 | admision_costo_final | DECIMAL(10,2) | admissions | ❌ | >= 0 | 14500.00 | Costo real |
| 61 | admision_garantia | BOOLEAN | admissions | ❌ | - | false | En garantía |
| 62 | admision_items_personales | TEXT | admissions | ❌ | - | GPS, CD player | Objetos del cliente |
| 63 | admision_condicion_exterior | TEXT | admissions | ❌ | - | Rayón puerta izq. | Estado exterior |
| 64 | admision_fotos_ingreso | JSON | admissions | ❌ | array URLs | ["url1","url2"] | URLs de fotos |
| 65 | admision_fotos_trabajo | JSON | admissions | ❌ | array URLs | ["url3","url4"] | Fotos del trabajo |
| 66 | admision_fotos_entrega | JSON | admissions | ❌ | array URLs | ["url5","url6"] | Fotos al entregar |
| 67 | admision_fecha_entrega | DATETIME | admissions | ❌ | - | 2025-01-20 10:00 | Entrega al cliente |
| 68 | admision_firma_cliente | TEXT | admissions | ❌ | base64 | data:image/png... | Firma digital |
| 69 | admision_satisfaccion | INTEGER | admissions | ❌ | 1-5 | 5 | Rating del cliente |
| 70 | trabajo_descripcion | TEXT | repair_jobs | ✅ | - | Cambio de aceite | Descripción trabajo |
| 71 | trabajo_tipo | ENUM | repair_jobs | ❌ | reparación/mantenimiento | reparación | Tipo de trabajo |
| 72 | trabajo_estado | ENUM | repair_jobs | ✅ | pendiente/en curso/etc | pendiente | Estado |
| 73 | trabajo_mecanico | VARCHAR(100) | repair_jobs | ❌ | - | Pedro López | Mecánico asignado |
| 74 | trabajo_fecha_inicio | DATETIME | repair_jobs | ❌ | - | 2025-01-16 09:00 | Inicio |
| 75 | trabajo_fecha_fin | DATETIME | repair_jobs | ❌ | - | 2025-01-16 12:00 | Fin |
| 76 | trabajo_horas_estimadas | DECIMAL(5,2) | repair_jobs | ❌ | > 0 | 3.5 | Horas estimadas |
| 77 | trabajo_horas_reales | DECIMAL(5,2) | repair_jobs | ❌ | > 0 | 4.0 | Horas reales |
| 78 | trabajo_costo_mano_obra | DECIMAL(10,2) | repair_jobs | ❌ | >= 0 | 5000.00 | Costo de labor |
| 79 | trabajo_costo_repuestos | DECIMAL(10,2) | repair_jobs | ❌ | >= 0 | 8000.00 | Costo de partes |
| 80 | trabajo_costo_total | DECIMAL(10,2) | repair_jobs | ❌ | >= 0 | 13000.00 | Costo total |
| 81 | trabajo_garantia | BOOLEAN | repair_jobs | ❌ | - | true | Tiene garantía |
| 82 | trabajo_meses_garantia | INTEGER | repair_jobs | ❌ | > 0 | 6 | Meses de garantía |
| 83 | trabajo_notas | TEXT | repair_jobs | ❌ | - | Se cambió filtro | Notas del trabajo |
| 84 | repuesto_codigo | VARCHAR(50) | parts | ✅ | único | RP-12345 | Código de parte |
| 85 | repuesto_nombre | VARCHAR(200) | parts | ✅ | - | Filtro de aceite | Nombre |
| 86 | repuesto_marca | VARCHAR(100) | parts | ❌ | - | Mann | Marca del repuesto |
| 87 | repuesto_cantidad | INTEGER | parts | ✅ | > 0 | 2 | Cantidad |
| 88 | repuesto_precio_unitario | DECIMAL(10,2) | parts | ✅ | > 0 | 1500.00 | Precio por unidad |
| 89 | repuesto_precio_total | DECIMAL(10,2) | parts | ✅ | > 0 | 3000.00 | Precio total |
| 90 | repuesto_stock_minimo | INTEGER | inventory | ❌ | >= 0 | 5 | Stock mínimo |
| 91 | repuesto_stock_actual | INTEGER | inventory | ✅ | >= 0 | 12 | Stock actual |
| 92 | checklist_gato | BOOLEAN | inspections | ❌ | - | true | Tiene gato |
| 93 | checklist_llave_ruedas | BOOLEAN | inspections | ❌ | - | true | Tiene llave |
| 94 | checklist_rueda_auxilio | BOOLEAN | inspections | ❌ | - | true | Tiene auxilio |
| 95 | checklist_triangulos | BOOLEAN | inspections | ❌ | - | false | Tiene triángulos |
| 96 | checklist_matafuego | BOOLEAN | inspections | ❌ | - | true | Tiene matafuego |

---

## 3️⃣ ESQUEMA DE BASE DE DATOS RELACIONAL

### Modelo Entidad-Relación Simplificado

```
CLIENTS (1) ──┬──> (N) VEHICLES
              │
              └──> (N) ADMISSIONS

VEHICLES (1) ────> (N) ADMISSIONS

ADMISSIONS (1) ──┬──> (N) REPAIR_JOBS
                 │
                 └──> (1) INSPECTION

REPAIR_JOBS (1) ──> (N) JOB_PARTS

PARTS (1) ──────> (N) JOB_PARTS
           └──────> (1) INVENTORY

USERS (1) ───────> (N) ADMISSIONS (responsable)
      (1) ───────> (N) REPAIR_JOBS (mecánico)

ADMISSIONS (1) ──> (N) ATTACHMENTS
REPAIR_JOBS (1) ──> (N) ATTACHMENTS

ADMISSIONS (N) <──> (N) AUDIT_LOGS
```

### DDL Sugerido para PostgreSQL

```sql
-- ============================================
-- TABLA: clients (Clientes)
-- ============================================
CREATE TABLE clients (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nombre VARCHAR(100) NOT NULL,
    apellido VARCHAR(100),
    email VARCHAR(255),
    telefono VARCHAR(20) NOT NULL,
    telefono_secundario VARCHAR(20),
    direccion VARCHAR(255),
    ciudad VARCHAR(100),
    provincia VARCHAR(100),
    codigo_postal VARCHAR(20),
    pais VARCHAR(100) DEFAULT 'Argentina',
    tipo_documento VARCHAR(20) CHECK (tipo_documento IN ('DNI', 'CUIT', 'Pasaporte', 'Otro')),
    numero_documento VARCHAR(50),
    fecha_nacimiento DATE,
    notas TEXT,
    descuento DECIMAL(5,2) DEFAULT 0 CHECK (descuento >= 0 AND descuento <= 100),
    vip BOOLEAN DEFAULT false,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT unique_telefono UNIQUE (telefono)
);

CREATE INDEX idx_clients_telefono ON clients(telefono);
CREATE INDEX idx_clients_email ON clients(email);
CREATE INDEX idx_clients_documento ON clients(numero_documento);

-- ============================================
-- TABLA: vehicles (Vehículos)
-- ============================================
CREATE TABLE vehicles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    cliente_id UUID NOT NULL REFERENCES clients(id) ON DELETE CASCADE,
    marca VARCHAR(50) NOT NULL,
    modelo VARCHAR(100) NOT NULL,
    año INTEGER CHECK (año >= 1900 AND año <= 2100),
    patente VARCHAR(20) NOT NULL,
    vin VARCHAR(17),
    color VARCHAR(50),
    tipo_vehiculo VARCHAR(50) CHECK (tipo_vehiculo IN ('automóvil', 'camioneta', 'moto', 'camión', 'utilitario')),
    tipo_combustible VARCHAR(50) CHECK (tipo_combustible IN ('nafta', 'diesel', 'gnc', 'híbrido', 'eléctrico')),
    transmision VARCHAR(50) CHECK (transmision IN ('manual', 'automática', 'semi-automática')),
    kilometraje INTEGER CHECK (kilometraje >= 0),
    numero_motor VARCHAR(50),
    numero_chasis VARCHAR(50),
    cilindrada VARCHAR(20),
    potencia VARCHAR(20),
    peso INTEGER,
    capacidad_tanque INTEGER,
    categoria VARCHAR(50),
    uso VARCHAR(50) CHECK (uso IN ('particular', 'comercial', 'taxi', 'remis')),
    poliza_seguro VARCHAR(50),
    compañia_seguro VARCHAR(100),
    vencimiento_seguro DATE,
    vencimiento_vtv DATE,
    vencimiento_patente DATE,
    notas TEXT,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT unique_patente UNIQUE (patente),
    CONSTRAINT unique_vin UNIQUE (vin)
);

CREATE INDEX idx_vehicles_cliente ON vehicles(cliente_id);
CREATE INDEX idx_vehicles_patente ON vehicles(patente);
CREATE INDEX idx_vehicles_marca_modelo ON vehicles(marca, modelo);

-- ============================================
-- TABLA: vehicle_specs (Especificaciones técnicas)
-- ============================================
CREATE TABLE vehicle_specs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    vehiculo_id UUID NOT NULL REFERENCES vehicles(id) ON DELETE CASCADE,
    traccion VARCHAR(20),
    numero_puertas INTEGER,
    numero_asientos INTEGER,
    tipo_frenos_delanteros VARCHAR(50),
    tipo_frenos_traseros VARCHAR(50),
    suspension_delantera VARCHAR(100),
    suspension_trasera VARCHAR(100),
    neumático_delantero VARCHAR(50),
    neumático_trasero VARCHAR(50),
    presion_delantero DECIMAL(4,1),
    presion_trasero DECIMAL(4,1),
    aceite_motor VARCHAR(50),
    capacidad_aceite DECIMAL(4,2),
    liquido_frenos VARCHAR(50),
    liquido_refrigerante VARCHAR(50),
    CONSTRAINT unique_vehiculo_specs UNIQUE (vehiculo_id)
);

-- ============================================
-- TABLA: admissions (Admisiones/Ingresos)
-- ============================================
CREATE TABLE admissions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    numero_orden VARCHAR(20) NOT NULL,
    vehiculo_id UUID NOT NULL REFERENCES vehicles(id),
    cliente_id UUID NOT NULL REFERENCES clients(id),
    fecha_ingreso DATE NOT NULL,
    hora_ingreso TIME NOT NULL,
    kilometraje_actual INTEGER CHECK (kilometraje_actual >= 0),
    nivel_combustible VARCHAR(20) CHECK (nivel_combustible IN ('vacío', '1/4', '1/2', '3/4', 'lleno')),
    prioridad VARCHAR(20) CHECK (prioridad IN ('baja', 'media', 'alta', 'urgente')),
    estado VARCHAR(50) CHECK (estado IN ('pendiente', 'diagnóstico', 'espera repuestos', 'en reparación', 'listo', 'entregado', 'facturado', 'archivado', 'cancelado')),
    motivo_ingreso TEXT,
    diagnostico_inicial TEXT,
    diagnostico_final TEXT,
    observaciones TEXT,
    necesita_remolque BOOLEAN DEFAULT false,
    fecha_remolque TIMESTAMP,
    ubicacion_taller VARCHAR(50),
    responsable_id UUID REFERENCES users(id),
    responsable VARCHAR(100),
    fecha_inicio TIMESTAMP,
    fecha_fin_estimada DATE,
    fecha_fin_real TIMESTAMP,
    estimado_dias INTEGER CHECK (estimado_dias > 0),
    estimado_costo DECIMAL(10,2) CHECK (estimado_costo >= 0),
    costo_final DECIMAL(10,2) CHECK (costo_final >= 0),
    garantia BOOLEAN DEFAULT false,
    items_personales TEXT,
    condicion_exterior TEXT,
    fotos_ingreso JSON,
    fotos_trabajo JSON,
    fotos_entrega JSON,
    fecha_entrega TIMESTAMP,
    firma_cliente TEXT,
    satisfaccion INTEGER CHECK (satisfaccion >= 1 AND satisfaccion <= 5),
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT unique_numero_orden UNIQUE (numero_orden),
    CONSTRAINT check_remolque CHECK (
        (necesita_remolque = false) OR 
        (necesita_remolque = true AND fecha_remolque IS NOT NULL)
    )
);

CREATE INDEX idx_admissions_vehiculo ON admissions(vehiculo_id);
CREATE INDEX idx_admissions_cliente ON admissions(cliente_id);
CREATE INDEX idx_admissions_numero_orden ON admissions(numero_orden);
CREATE INDEX idx_admissions_estado ON admissions(estado);
CREATE INDEX idx_admissions_fecha_ingreso ON admissions(fecha_ingreso);

-- ============================================
-- TABLA: inspections (Checklist de recepción)
-- ============================================
CREATE TABLE inspections (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    admision_id UUID NOT NULL REFERENCES admissions(id) ON DELETE CASCADE,
    gato BOOLEAN DEFAULT false,
    llave_ruedas BOOLEAN DEFAULT false,
    rueda_auxilio BOOLEAN DEFAULT false,
    triangulos BOOLEAN DEFAULT false,
    matafuego BOOLEAN DEFAULT false,
    botiquin BOOLEAN DEFAULT false,
    documentacion BOOLEAN DEFAULT false,
    radio_funciona BOOLEAN DEFAULT false,
    aire_funciona BOOLEAN DEFAULT false,
    luces_funcionan BOOLEAN DEFAULT false,
    limpiaparabrisas_funciona BOOLEAN DEFAULT false,
    espejos_completos BOOLEAN DEFAULT false,
    tapizado_buen_estado BOOLEAN DEFAULT false,
    sin_abolladuras BOOLEAN DEFAULT false,
    sin_rayones BOOLEAN DEFAULT false,
    notas_adicionales TEXT,
    fecha_inspeccion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT unique_admision_inspection UNIQUE (admision_id)
);

-- ============================================
-- TABLA: repair_jobs (Trabajos de reparación)
-- ============================================
CREATE TABLE repair_jobs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    admision_id UUID NOT NULL REFERENCES admissions(id) ON DELETE CASCADE,
    descripcion TEXT NOT NULL,
    tipo_trabajo VARCHAR(50) CHECK (tipo_trabajo IN ('reparación', 'mantenimiento', 'diagnóstico', 'chapa y pintura', 'electricidad', 'mecánica', 'otro')),
    estado VARCHAR(50) CHECK (estado IN ('pendiente', 'en curso', 'pausado', 'completado', 'cancelado')),
    mecanico_id UUID REFERENCES users(id),
    mecanico VARCHAR(100),
    prioridad VARCHAR(20) CHECK (prioridad IN ('baja', 'media', 'alta')),
    fecha_inicio TIMESTAMP,
    fecha_fin TIMESTAMP,
    horas_estimadas DECIMAL(5,2),
    horas_reales DECIMAL(5,2),
    costo_mano_obra DECIMAL(10,2) CHECK (costo_mano_obra >= 0),
    costo_repuestos DECIMAL(10,2) CHECK (costo_repuestos >= 0),
    costo_total DECIMAL(10,2) CHECK (costo_total >= 0),
    garantia BOOLEAN DEFAULT false,
    meses_garantia INTEGER CHECK (meses_garantia > 0),
    notas TEXT,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_repair_jobs_admision ON repair_jobs(admision_id);
CREATE INDEX idx_repair_jobs_mecanico ON repair_jobs(mecanico_id);
CREATE INDEX idx_repair_jobs_estado ON repair_jobs(estado);

-- ============================================
-- TABLA: parts (Catálogo de repuestos)
-- ============================================
CREATE TABLE parts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    codigo VARCHAR(50) NOT NULL,
    nombre VARCHAR(200) NOT NULL,
    descripcion TEXT,
    marca VARCHAR(100),
    categoria VARCHAR(100),
    precio_compra DECIMAL(10,2),
    precio_venta DECIMAL(10,2) NOT NULL CHECK (precio_venta > 0),
    margen_ganancia DECIMAL(5,2),
    proveedor VARCHAR(200),
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT unique_codigo_parte UNIQUE (codigo)
);

CREATE INDEX idx_parts_codigo ON parts(codigo);
CREATE INDEX idx_parts_nombre ON parts(nombre);
CREATE INDEX idx_parts_categoria ON parts(categoria);

-- ============================================
-- TABLA: inventory (Inventario de repuestos)
-- ============================================
CREATE TABLE inventory (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    parte_id UUID NOT NULL REFERENCES parts(id) ON DELETE CASCADE,
    stock_actual INTEGER NOT NULL CHECK (stock_actual >= 0),
    stock_minimo INTEGER DEFAULT 0 CHECK (stock_minimo >= 0),
    stock_maximo INTEGER CHECK (stock_maximo >= stock_minimo),
    ubicacion_almacen VARCHAR(100),
    ultima_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT unique_parte_inventory UNIQUE (parte_id)
);

CREATE INDEX idx_inventory_stock_bajo ON inventory(parte_id) WHERE stock_actual <= stock_minimo;

-- ============================================
-- TABLA: job_parts (Repuestos usados en trabajos)
-- ============================================
CREATE TABLE job_parts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    trabajo_id UUID NOT NULL REFERENCES repair_jobs(id) ON DELETE CASCADE,
    parte_id UUID NOT NULL REFERENCES parts(id),
    cantidad INTEGER NOT NULL CHECK (cantidad > 0),
    precio_unitario DECIMAL(10,2) NOT NULL CHECK (precio_unitario > 0),
    precio_total DECIMAL(10,2) NOT NULL CHECK (precio_total > 0),
    descuento DECIMAL(5,2) DEFAULT 0 CHECK (descuento >= 0 AND descuento <= 100),
    fecha_agregado TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_job_parts_trabajo ON job_parts(trabajo_id);
CREATE INDEX idx_job_parts_parte ON job_parts(parte_id);

-- ============================================
-- TABLA: invoices (Facturas)
-- ============================================
CREATE TABLE invoices (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    numero_factura VARCHAR(50) NOT NULL,
    admision_id UUID NOT NULL REFERENCES admissions(id),
    cliente_id UUID NOT NULL REFERENCES clients(id),
    fecha_emision DATE NOT NULL,
    fecha_vencimiento DATE,
    subtotal DECIMAL(10,2) NOT NULL CHECK (subtotal >= 0),
    impuestos DECIMAL(10,2) DEFAULT 0 CHECK (impuestos >= 0),
    descuentos DECIMAL(10,2) DEFAULT 0 CHECK (descuentos >= 0),
    total DECIMAL(10,2) NOT NULL CHECK (total >= 0),
    estado VARCHAR(50) CHECK (estado IN ('pendiente', 'pagada', 'vencida', 'anulada')),
    metodo_pago VARCHAR(50),
    notas TEXT,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT unique_numero_factura UNIQUE (numero_factura)
);

CREATE INDEX idx_invoices_admision ON invoices(admision_id);
CREATE INDEX idx_invoices_cliente ON invoices(cliente_id);
CREATE INDEX idx_invoices_estado ON invoices(estado);

-- ============================================
-- TABLA: attachments (Fotos y documentos)
-- ============================================
CREATE TABLE attachments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    entidad_tipo VARCHAR(50) NOT NULL CHECK (entidad_tipo IN ('admision', 'trabajo', 'vehiculo', 'cliente')),
    entidad_id UUID NOT NULL,
    nombre_archivo VARCHAR(255) NOT NULL,
    tipo_archivo VARCHAR(100),
    tamaño_bytes BIGINT,
    url_original VARCHAR(500) NOT NULL,
    url_thumbnail VARCHAR(500),
    categoria VARCHAR(50) CHECK (categoria IN ('daños', 'antes', 'después', 'documento', 'factura', 'presupuesto', 'otro')),
    descripcion TEXT,
    fecha_subida TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    subido_por UUID REFERENCES users(id)
);

CREATE INDEX idx_attachments_entidad ON attachments(entidad_tipo, entidad_id);

-- ============================================
-- TABLA: users (Usuarios del sistema)
-- ============================================
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nombre VARCHAR(100) NOT NULL,
    apellido VARCHAR(100),
    email VARCHAR(255) NOT NULL,
    telefono VARCHAR(20),
    rol VARCHAR(50) CHECK (rol IN ('admin', 'gerente', 'recepcionista', 'mecánico', 'vendedor')),
    activo BOOLEAN DEFAULT true,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT unique_email_user UNIQUE (email)
);

CREATE INDEX idx_users_rol ON users(rol);
CREATE INDEX idx_users_activo ON users(activo);

-- ============================================
-- TABLA: audit_logs (Auditoría de cambios)
-- ============================================
CREATE TABLE audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tabla VARCHAR(100) NOT NULL,
    registro_id UUID NOT NULL,
    accion VARCHAR(50) CHECK (accion IN ('INSERT', 'UPDATE', 'DELETE')),
    usuario_id UUID REFERENCES users(id),
    datos_anteriores JSON,
    datos_nuevos JSON,
    fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_audit_logs_tabla_registro ON audit_logs(tabla, registro_id);
CREATE INDEX idx_audit_logs_usuario ON audit_logs(usuario_id);
CREATE INDEX idx_audit_logs_fecha ON audit_logs(fecha);

-- ============================================
-- TRIGGERS PARA ACTUALIZAR fecha_actualizacion
-- ============================================
CREATE OR REPLACE FUNCTION update_timestamp()
RETURNS TRIGGER AS $$
BEGIN
    NEW.fecha_actualizacion = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_clients_timestamp BEFORE UPDATE ON clients
    FOR EACH ROW EXECUTE FUNCTION update_timestamp();

CREATE TRIGGER update_vehicles_timestamp BEFORE UPDATE ON vehicles
    FOR EACH ROW EXECUTE FUNCTION update_timestamp();

CREATE TRIGGER update_admissions_timestamp BEFORE UPDATE ON admissions
    FOR EACH ROW EXECUTE FUNCTION update_timestamp();

CREATE TRIGGER update_repair_jobs_timestamp BEFORE UPDATE ON repair_jobs
    FOR EACH ROW EXECUTE FUNCTION update_timestamp();
```

---

## 4️⃣ API REST - ENDPOINTS MINIMAL-VIABLE

### Base URL
```
https://{project_id}.supabase.co/functions/v1/server
```

### Autenticación
Todas las peticiones requieren header:
```
Authorization: Bearer {publicAnonKey}
```

---

### **CLIENTES**

#### **POST /clientes** - Crear cliente
```json
{
  "nombre": "Juan",
  "apellido": "Pérez",
  "email": "juan@email.com",
  "telefono": "11-1234-5678",
  "direccion": "Av. Corrientes 1234",
  "ciudad": "Buenos Aires"
}
```
**Respuesta 201:**
```json
{
  "success": true,
  "cliente": {
    "id": "uuid",
    "nombre": "Juan",
    ...
  }
}
```
**Errores:** 400 (datos inválidos), 500

#### **GET /clientes** - Obtener todos los clientes
**Respuesta 200:**
```json
{
  "clientes": [
    {
      "id": "uuid",
      "nombre": "Juan",
      "telefono": "11-1234-5678",
      ...
    }
  ]
}
```

#### **GET /clientes/:id** - Obtener cliente por ID
**Respuesta 200:**
```json
{
  "cliente": { ... }
}
```
**Errores:** 404

#### **PUT /clientes/:id** - Actualizar cliente
```json
{
  "telefono": "11-9999-8888",
  "email": "nuevo@email.com"
}
```
**Respuesta 200:**
```json
{
  "success": true,
  "cliente": { ... }
}
```

---

### **VEHÍCULOS**

#### **POST /vehiculos** - Crear vehículo
```json
{
  "cliente_id": "uuid",
  "marca": "Toyota",
  "modelo": "Corolla",
  "año": "2020",
  "patente": "ABC123",
  "color": "Blanco",
  "tipo_combustible": "nafta"
}
```
**Validaciones:**
- `cliente_id`, `marca`, `modelo`, `patente` obligatorios
- `patente` única

**Respuesta 201:**
```json
{
  "success": true,
  "vehiculo": { ... }
}
```

#### **GET /vehiculos** - Obtener todos los vehículos

#### **GET /vehiculos/:id** - Obtener vehículo por ID

#### **GET /clientes/:clienteId/vehiculos** - Vehículos de un cliente

#### **PUT /vehiculos/:id** - Actualizar vehículo

---

### **ADMISIONES**

#### **POST /admisiones** - Crear admisión/ingreso
```json
{
  "vehiculo_id": "uuid",
  "cliente_id": "uuid",
  "fecha_ingreso": "2025-01-15",
  "hora_ingreso": "14:30",
  "kilometraje_actual": 51000,
  "nivel_combustible": "1/2",
  "prioridad": "media",
  "motivo_ingreso": "Ruido en motor",
  "diagnostico_inicial": "Posible problema en válvulas",
  "necesita_remolque": false,
  "ubicacion_taller": "Bahía 3",
  "responsable": "Carlos Méndez",
  "estimado_dias": 3,
  "estimado_costo": 15000,
  "checklist": {
    "gato": true,
    "llave_ruedas": true,
    ...
  }
}
```
**Validación especial:**
- Si `necesita_remolque` = true → `fecha_remolque` obligatorio

**Respuesta 201:**
```json
{
  "success": true,
  "admision": {
    "id": "uuid",
    "numero_orden": "ORD-1736967890123",
    "estado": "pendiente",
    ...
  }
}
```

#### **GET /admisiones** - Obtener todas las admisiones

#### **GET /admisiones/:id** - Obtener admisión por ID

#### **PUT /admisiones/:id** - Actualizar admisión

#### **PUT /admisiones/:id/estado** - Cambiar estado de admisión
```json
{
  "estado": "en reparación",
  "notas": "Iniciando trabajos de mecánica"
}
```
**Estados válidos:**
- pendiente → diagnóstico
- diagnóstico → espera repuestos / en reparación
- espera repuestos → en reparación
- en reparación → listo
- listo → entregado
- entregado → facturado
- cualquiera → cancelado

---

### **TRABAJOS DE REPARACIÓN**

#### **POST /trabajos** - Crear trabajo
```json
{
  "admision_id": "uuid",
  "descripcion": "Cambio de aceite y filtro",
  "tipo_trabajo": "mantenimiento",
  "mecanico_asignado": "Pedro López",
  "prioridad": "media",
  "tiempo_estimado_horas": 2,
  "costo_mano_obra": 5000,
  "repuestos": [
    {
      "codigo": "ACE-001",
      "nombre": "Aceite sintético 5W30",
      "cantidad": 4,
      "precio_unitario": 2000
    }
  ]
}
```

#### **GET /admisiones/:admisionId/trabajos** - Trabajos de una admisión

#### **PUT /trabajos/:id** - Actualizar trabajo

---

### **BÚSQUEDA**

#### **GET /buscar/patente/:patente** - Buscar por patente
**Ejemplo:** `/buscar/patente/ABC123`

**Respuesta 200:**
```json
{
  "vehiculo": { ... },
  "cliente": { ... },
  "admisiones": [ ... ]
}
```

#### **GET /buscar/orden/:numeroOrden** - Buscar por número de orden
**Ejemplo:** `/buscar/orden/ORD-2025001`

**Respuesta 200:**
```json
{
  "admision": { ... },
  "vehiculo": { ... },
  "cliente": { ... },
  "trabajos": [ ... ]
}
```

---

### **ESTADÍSTICAS**

#### **GET /estadisticas** - Obtener estadísticas generales
**Respuesta 200:**
```json
{
  "estadisticas": {
    "total_admisiones": 25,
    "por_estado": {
      "pendiente": 5,
      "en reparación": 10,
      "listo": 8,
      "entregado": 2
    },
    "por_prioridad": {
      "baja": 8,
      "media": 12,
      "alta": 5
    }
  }
}
```

---

## 5️⃣ GESTIÓN DE FOTOS Y ADJUNTOS

### Requisitos Técnicos

**Formatos permitidos:**
- Imágenes: JPEG, PNG, WebP
- Documentos: PDF
- Tamaño máximo: 10 MB por archivo
- Resolución recomendada: 1920x1080 para fotos

**Versiones generadas:**
- **Original:** Resolución completa
- **Thumbnail:** 200x200px (para listas)
- **Medium:** 800x600px (para vista rápida)

**Metadatos almacenados:**
```json
{
  "nombre_archivo": "vehiculo_frente.jpg",
  "tipo": "image/jpeg",
  "tamaño_bytes": 2456789,
  "categoria": "ingreso",
  "descripcion": "Vista frontal del vehículo al ingresar",
  "fecha_subida": "2025-01-15T14:30:00Z",
  "subido_por": "uuid_usuario",
  "geolocalizacion": {
    "lat": -34.603722,
    "lng": -58.381592
  }
}
```

### Categorías de Fotos

1. **Ingreso (daños):**
   - 360° del exterior
   - Interior (tablero, asientos, cajuela)
   - Rayones/abolladuras preexistentes
   - Nivel de combustible

2. **Durante trabajo:**
   - Componentes dañados
   - Proceso de reparación
   - Partes reemplazadas

3. **Entrega:**
   - Vehículo terminado
   - Trabajo realizado
   - Documentación firmada

### Esquema de Naming
```
admision_{id}/ingreso/{timestamp}_{categoria}_{numero}.jpg
admision_{id}/trabajo/{timestamp}_{descripcion}.jpg
admision_{id}/entrega/{timestamp}_{vista}.jpg
```

**Ejemplo:**
```
admision_abc123/ingreso/20250115143000_frente_01.jpg
admision_abc123/trabajo/20250116100000_motor_filtro.jpg
admision_abc123/entrega/20250118150000_completo.jpg
```

### Flujo de Upload

1. Cliente selecciona archivo
2. Frontend valida formato y tamaño
3. Se genera thumbnail en el navegador
4. Upload al storage de Supabase
5. Backend guarda URL y metadatos en tabla `attachments`
6. Se retorna URL firmada para acceso

### Storage en Supabase

```typescript
// Crear bucket (solo una vez)
await supabase.storage.createBucket('make-89b561df-vehiculos', {
  public: false,
  fileSizeLimit: 10485760 // 10MB
});

// Upload de archivo
const { data, error } = await supabase.storage
  .from('make-89b561df-vehiculos')
  .upload(`admision_${id}/ingreso/${filename}`, file);

// Obtener URL firmada (válida 1 hora)
const { data: signedUrl } = await supabase.storage
  .from('make-89b561df-vehiculos')
  .createSignedUrl(path, 3600);
```

---

## 6️⃣ WORKFLOW Y ESTADOS

### Máquina de Estados para Admisiones

```
┌─────────────┐
│  PENDIENTE  │ ← Estado inicial al ingresar vehículo
└──────┬──────┘
       │
       ↓
┌──────────────┐
│ DIAGNÓSTICO  │ ← Mecánico revisa y diagnostica
└──────┬───────┘
       │
       ├───→ ┌────────────────────┐
       │     │ ESPERA REPUESTOS   │ ← Falta algún repuesto
       │     └──────────┬─────────┘
       │                │
       ↓                ↓
┌──────────────────┐
│ EN REPARACIÓN    │ ← Trabajo activo
└──────┬───────────┘
       │
       ↓
┌──────────┐
│  LISTO   │ ← Trabajo terminado, esperando al cliente
└──────┬───┘
       │
       ↓
┌────────────┐
│ ENTREGADO  │ ← Cliente retiró el vehículo
└──────┬─────┘
       │
       ↓
┌─────────────┐
│ FACTURADO   │ ← Factura generada y pagada
└──────┬──────┘
       │
       ↓
┌─────────────┐
│ ARCHIVADO   │ ← Cerrado definitivamente
└─────────────┘

       ┌──────────────┐
       │  CANCELADO   │ ← Puede cancelarse desde cualquier estado
       └──────────────┘
```

### Reglas de Transición

| Desde | Hacia | Condiciones | Acciones |
|-------|-------|-------------|----------|
| pendiente | diagnóstico | Mecánico asignado | Notificar mecánico |
| diagnóstico | espera repuestos | Falta repuesto | Crear orden de compra |
| diagnóstico | en reparación | Todo listo | Iniciar cronómetro |
| espera repuestos | en reparación | Repuestos llegaron | Notificar mecánico |
| en reparación | listo | Trabajo completado | Notificar cliente (SMS/Email) |
| listo | entregado | Cliente firmó | Generar factura |
| entregado | facturado | Pago recibido | Actualizar caja |
| facturado | archivado | 30 días después | Mover a histórico |
| cualquiera | cancelado | Motivo válido | Log de auditoría |

### Notificaciones Sugeridas

**Al cliente:**
- ✅ Ingreso confirmado (SMS + Email)
- 🔍 Diagnóstico completado con presupuesto
- ⏳ Demora por espera de repuestos
- ✅ Vehículo listo para retirar
- 📄 Factura disponible

**Al taller:**
- 🚗 Nuevo ingreso asignado
- ⚠️ Repuesto bajo stock
- 📅 Trabajo vencido (pasó fecha estimada)
- 💰 Factura pendiente de pago

---

## 7️⃣ REGLAS DE NEGOCIO Y VALIDACIONES AVANZADAS

### Detección de Duplicados

**Clientes:**
```sql
-- Detectar por teléfono
SELECT * FROM clients 
WHERE telefono = :nuevo_telefono
LIMIT 1;

-- Detectar por documento
SELECT * FROM clients 
WHERE tipo_documento = :tipo 
  AND numero_documento = :numero
LIMIT 1;
```

**Vehículos:**
```sql
-- Detectar por patente
SELECT * FROM vehicles 
WHERE patente = :nueva_patente
LIMIT 1;

-- Detectar por VIN
SELECT * FROM vehicles 
WHERE vin = :nuevo_vin
LIMIT 1;
```

**Acción:** Si existe, mostrar modal:
```
⚠️ POSIBLE DUPLICADO

Ya existe un cliente con este teléfono:
Juan Pérez - Tel: 11-1234-5678
Última visita: 2024-12-10

¿Deseas usar el cliente existente o crear uno nuevo?

[Usar existente] [Crear nuevo de todas formas]
```

### Validaciones Multi-Campo

1. **Remolque obligatorio:**
```typescript
if (admision.necesita_remolque === true && !admision.fecha_remolque) {
  throw new Error("Si necesita remolque, debe especificar fecha");
}
```

2. **Fechas coherentes:**
```typescript
if (admision.fecha_fin_real && admision.fecha_inicio) {
  if (admision.fecha_fin_real < admision.fecha_inicio) {
    throw new Error("Fecha de fin no puede ser anterior a fecha de inicio");
  }
}
```

3. **Costo final vs estimado:**
```typescript
if (admision.costo_final > admision.estimado_costo * 1.5) {
  // Alerta: costo excede 50% del estimado
  notificar_gerente({
    tipo: "sobrecosto",
    admision_id: admision.id,
    diferencia: admision.costo_final - admision.estimado_costo
  });
}
```

4. **Stock mínimo:**
```typescript
// Al usar repuesto en trabajo
const inventario = await getInventory(parte_id);
if (inventario.stock_actual - cantidad < inventario.stock_minimo) {
  notificar_compras({
    tipo: "stock_bajo",
    parte_id,
    stock_actual: inventario.stock_actual - cantidad,
    stock_minimo: inventario.stock_minimo
  });
}
```

### Límites Financieros

```typescript
// Descuento máximo sin autorización
const MAX_DESCUENTO_SIN_AUTH = 15; // %

if (descuento > MAX_DESCUENTO_SIN_AUTH) {
  return {
    error: "Descuento requiere autorización de gerente",
    requiere_autorizacion: true
  };
}

// Monto máximo para crédito
const MAX_CREDITO = 50000; // $

if (factura.total > MAX_CREDITO && metodo_pago === 'credito') {
  return {
    error: "Monto excede límite de crédito. Requiere pago parcial.",
    limite: MAX_CREDITO
  };
}
```

### Auditoría de Cambios

```sql
-- Trigger para auditar cambios en admisiones
CREATE OR REPLACE FUNCTION audit_admission_changes()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO audit_logs (
        tabla,
        registro_id,
        accion,
        usuario_id,
        datos_anteriores,
        datos_nuevos
    ) VALUES (
        'admissions',
        NEW.id,
        TG_OP,
        current_setting('app.current_user_id', true)::UUID,
        row_to_json(OLD),
        row_to_json(NEW)
    );
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER audit_admissions
AFTER INSERT OR UPDATE OR DELETE ON admissions
FOR EACH ROW EXECUTE FUNCTION audit_admission_changes();
```

---

## 8️⃣ EJEMPLO DE UI EN REACT

### Estructura de Archivos

```
src/
├── App.tsx                          # Componente principal
├── components/
│   ├── FormularioVehiculo.tsx       # Formulario de ingreso (multi-step)
│   ├── ListaVehiculos.tsx           # Lista de vehículos en taller
│   ├── DetalleAdmision.tsx          # Vista detallada de una admisión
│   ├── Estadisticas.tsx             # Dashboard con gráficos
│   ├── BusquedaRapida.tsx           # Búsqueda por patente/orden
│   ├── CambioEstado.tsx             # Modal para cambiar estado
│   └── ui/
│       ├── button.tsx               # Componentes Shadcn
│       ├── input.tsx
│       ├── select.tsx
│       ├── tabs.tsx
│       ├── calendar.tsx
│       └── ...
├── hooks/
│   ├── useVehiculos.ts              # Hook para CRUD de vehículos
│   ├── useAdmisiones.ts             # Hook para CRUD de admisiones
│   └── useEstadisticas.ts           # Hook para stats
├── utils/
│   ├── supabase/
│   │   └── info.tsx                 # Configuración de Supabase
│   ├── validaciones.ts              # Funciones de validación
│   └── formatters.ts                # Formateadores (fecha, moneda)
└── types/
    └── index.ts                     # Tipos TypeScript
```

### Tipos TypeScript

```typescript
// types/index.ts
export interface Cliente {
  id: string;
  nombre: string;
  apellido?: string;
  email?: string;
  telefono: string;
  telefono_secundario?: string;
  direccion?: string;
  ciudad?: string;
  codigo_postal?: string;
  tipo_documento?: string;
  numero_documento?: string;
  notas?: string;
  fecha_creacion: string;
  fecha_actualizacion: string;
}

export interface Vehiculo {
  id: string;
  cliente_id: string;
  marca: string;
  modelo: string;
  año?: string;
  patente: string;
  vin?: string;
  color?: string;
  tipo_vehiculo?: string;
  tipo_combustible?: string;
  transmision?: string;
  kilometraje?: number;
  numero_motor?: string;
  notas?: string;
  fecha_creacion: string;
}

export interface Admision {
  id: string;
  numero_orden: string;
  vehiculo_id: string;
  cliente_id: string;
  fecha_ingreso: string;
  hora_ingreso: string;
  kilometraje_actual: number;
  nivel_combustible: string;
  prioridad: 'baja' | 'media' | 'alta' | 'urgente';
  estado: 'pendiente' | 'diagnóstico' | 'espera repuestos' | 'en reparación' | 'listo' | 'entregado';
  motivo_ingreso: string;
  diagnostico_inicial?: string;
  observaciones?: string;
  necesita_remolque: boolean;
  fecha_remolque?: string;
  ubicacion_taller?: string;
  responsable?: string;
  estimado_dias?: number;
  estimado_costo?: number;
  garantia: boolean;
  checklist?: Record<string, boolean>;
  fecha_creacion: string;
}

export interface Trabajo {
  id: string;
  admision_id: string;
  descripcion: string;
  tipo_trabajo: string;
  estado: string;
  mecanico_asignado?: string;
  fecha_inicio?: string;
  fecha_fin?: string;
  costo_mano_obra: number;
  repuestos: Repuesto[];
}

export interface Repuesto {
  codigo: string;
  nombre: string;
  cantidad: number;
  precio_unitario: number;
  precio_total: number;
}
```

### Hook Custom: useAdmisiones

```typescript
// hooks/useAdmisiones.ts
import { useState, useEffect } from 'react';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import type { Admision } from '../types';

export function useAdmisiones() {
  const [admisiones, setAdmisiones] = useState<Admision[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const baseUrl = `https://${projectId}.supabase.co/functions/v1/server`;

  const fetchAdmisiones = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${baseUrl}/admisiones`, {
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`,
        },
      });
      if (!response.ok) throw new Error('Error al cargar admisiones');
      const data = await response.json();
      setAdmisiones(data.admisiones);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const crearAdmision = async (admisionData: Partial<Admision>) => {
    const response = await fetch(`${baseUrl}/admisiones`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${publicAnonKey}`,
      },
      body: JSON.stringify(admisionData),
    });
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || 'Error al crear admisión');
    }
    return response.json();
  };

  const actualizarEstado = async (id: string, estado: string, notas?: string) => {
    const response = await fetch(`${baseUrl}/admisiones/${id}/estado`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${publicAnonKey}`,
      },
      body: JSON.stringify({ estado, notas }),
    });
    if (!response.ok) throw new Error('Error al actualizar estado');
    return response.json();
  };

  useEffect(() => {
    fetchAdmisiones();
  }, []);

  return {
    admisiones,
    loading,
    error,
    crearAdmision,
    actualizarEstado,
    refetch: fetchAdmisiones,
  };
}
```

### Librerías Recomendadas

```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-hook-form": "^7.55.0",
    "zod": "^3.22.4",
    "@hookform/resolvers": "^3.3.4",
    "recharts": "^2.10.0",
    "lucide-react": "^0.300.0",
    "date-fns": "^3.0.0",
    "react-dropzone": "^14.2.3",
    "react-hot-toast": "^2.4.1"
  }
}
```

---

## 9️⃣ CASOS DE PRUEBA Y DATOS DE EJEMPLO

### Dataset de 10 Registros JSON

```json
{
  "clientes": [
    {
      "id": "c1",
      "nombre": "Juan",
      "apellido": "Pérez",
      "email": "juan.perez@email.com",
      "telefono": "11-1234-5678",
      "direccion": "Av. Corrientes 1234",
      "ciudad": "Buenos Aires",
      "tipo_documento": "DNI",
      "numero_documento": "12345678"
    },
    {
      "id": "c2",
      "nombre": "María",
      "apellido": "González",
      "email": "maria.gonzalez@email.com",
      "telefono": "11-2345-6789",
      "direccion": "Av. Rivadavia 5678",
      "ciudad": "Buenos Aires",
      "tipo_documento": "DNI",
      "numero_documento": "23456789"
    },
    {
      "id": "c3",
      "nombre": "Carlos",
      "apellido": "Rodríguez",
      "email": "carlos.rodriguez@email.com",
      "telefono": "11-3456-7890",
      "direccion": "Av. Santa Fe 9012",
      "ciudad": "Buenos Aires",
      "tipo_documento": "DNI",
      "numero_documento": "34567890"
    }
  ],
  "vehiculos": [
    {
      "id": "v1",
      "cliente_id": "c1",
      "marca": "Toyota",
      "modelo": "Corolla",
      "año": "2020",
      "patente": "ABC123",
      "color": "Blanco",
      "tipo_combustible": "nafta",
      "transmision": "manual",
      "kilometraje": 50000
    },
    {
      "id": "v2",
      "cliente_id": "c1",
      "marca": "Ford",
      "modelo": "Focus",
      "año": "2018",
      "patente": "DEF456",
      "color": "Gris",
      "tipo_combustible": "nafta",
      "transmision": "automática",
      "kilometraje": 75000
    },
    {
      "id": "v3",
      "cliente_id": "c2",
      "marca": "Chevrolet",
      "modelo": "Cruze",
      "año": "2021",
      "patente": "GHI789",
      "color": "Negro",
      "tipo_combustible": "diesel",
      "transmision": "automática",
      "kilometraje": 30000
    },
    {
      "id": "v4",
      "cliente_id": "c3",
      "marca": "Volkswagen",
      "modelo": "Golf",
      "año": "2019",
      "patente": "JKL012",
      "color": "Rojo",
      "tipo_combustible": "nafta",
      "transmision": "manual",
      "kilometraje": 60000
    }
  ],
  "admisiones": [
    {
      "id": "a1",
      "numero_orden": "ORD-2025001",
      "vehiculo_id": "v1",
      "cliente_id": "c1",
      "fecha_ingreso": "2025-01-15",
      "hora_ingreso": "10:00",
      "kilometraje_actual": 51000,
      "nivel_combustible": "1/2",
      "prioridad": "media",
      "estado": "en reparación",
      "motivo_ingreso": "Ruido extraño en el motor al acelerar",
      "diagnostico_inicial": "Posible problema en válvulas o tensor de correa",
      "ubicacion_taller": "Bahía 1",
      "responsable": "Carlos Méndez",
      "estimado_dias": 3,
      "estimado_costo": 15000,
      "garantia": false
    },
    {
      "id": "a2",
      "numero_orden": "ORD-2025002",
      "vehiculo_id": "v2",
      "cliente_id": "c1",
      "fecha_ingreso": "2025-01-16",
      "hora_ingreso": "14:30",
      "kilometraje_actual": 75500,
      "nivel_combustible": "1/4",
      "prioridad": "baja",
      "estado": "pendiente",
      "motivo_ingreso": "Service de 75.000 km",
      "diagnostico_inicial": "Mantenimiento preventivo",
      "ubicacion_taller": "Bahía 3",
      "responsable": "Pedro López",
      "estimado_dias": 1,
      "estimado_costo": 8000,
      "garantia": false
    },
    {
      "id": "a3",
      "numero_orden": "ORD-2025003",
      "vehiculo_id": "v3",
      "cliente_id": "c2",
      "fecha_ingreso": "2025-01-17",
      "hora_ingreso": "09:15",
      "kilometraje_actual": 30500,
      "nivel_combustible": "lleno",
      "prioridad": "alta",
      "estado": "listo",
      "motivo_ingreso": "Pérdida de aceite por junta de tapa de válvulas",
      "diagnostico_inicial": "Junta deteriorada, requiere reemplazo",
      "diagnostico_final": "Se reemplazó junta y se corrigió pérdida",
      "ubicacion_taller": "Bahía 2",
      "responsable": "Carlos Méndez",
      "estimado_dias": 2,
      "estimado_costo": 12000,
      "costo_final": 11500,
      "garantia": true,
      "fecha_fin_real": "2025-01-18T17:00:00Z"
    },
    {
      "id": "a4",
      "numero_orden": "ORD-2025004",
      "vehiculo_id": "v4",
      "cliente_id": "c3",
      "fecha_ingreso": "2025-01-18",
      "hora_ingreso": "11:00",
      "kilometraje_actual": 60200,
      "nivel_combustible": "3/4",
      "prioridad": "alta",
      "estado": "espera repuestos",
      "motivo_ingreso": "No arranca, batería descargada y posible alternador",
      "diagnostico_inicial": "Batería sin carga, alternador no carga correctamente",
      "ubicacion_taller": "Bahía 4",
      "responsable": "Pedro López",
      "estimado_dias": 4,
      "estimado_costo": 25000,
      "garantia": false,
      "necesita_remolque": true,
      "fecha_remolque": "2025-01-18T11:30:00Z"
    }
  ],
  "trabajos": [
    {
      "id": "t1",
      "admision_id": "a1",
      "descripcion": "Revisión y ajuste de válvulas",
      "tipo_trabajo": "reparación",
      "estado": "en curso",
      "mecanico": "Carlos Méndez",
      "fecha_inicio": "2025-01-16T08:00:00Z",
      "horas_estimadas": 4,
      "costo_mano_obra": 8000,
      "repuestos": [
        {
          "codigo": "JV-001",
          "nombre": "Junta de tapa de válvulas",
          "cantidad": 1,
          "precio_unitario": 3000
        }
      ]
    },
    {
      "id": "t2",
      "admision_id": "a1",
      "descripcion": "Cambio de correa de distribución y tensor",
      "tipo_trabajo": "mantenimiento",
      "estado": "pendiente",
      "mecanico": "Carlos Méndez",
      "horas_estimadas": 3,
      "costo_mano_obra": 7000,
      "repuestos": [
        {
          "codigo": "CD-005",
          "nombre": "Kit de distribución completo",
          "cantidad": 1,
          "precio_unitario": 12000
        }
      ]
    },
    {
      "id": "t3",
      "admision_id": "a2",
      "descripcion": "Service completo 75.000 km",
      "tipo_trabajo": "mantenimiento",
      "estado": "pendiente",
      "mecanico": "Pedro López",
      "horas_estimadas": 2,
      "costo_mano_obra": 5000,
      "repuestos": [
        {
          "codigo": "ACE-001",
          "nombre": "Aceite sintético 5W30 (4L)",
          "cantidad": 1,
          "precio_unitario": 8000
        },
        {
          "codigo": "FAC-002",
          "nombre": "Filtro de aceite",
          "cantidad": 1,
          "precio_unitario": 1500
        },
        {
          "codigo": "FAI-003",
          "nombre": "Filtro de aire",
          "cantidad": 1,
          "precio_unitario": 2000
        }
      ]
    },
    {
      "id": "t4",
      "admision_id": "a3",
      "descripcion": "Reemplazo de junta de tapa de válvulas",
      "tipo_trabajo": "reparación",
      "estado": "completado",
      "mecanico": "Carlos Méndez",
      "fecha_inicio": "2025-01-17T10:00:00Z",
      "fecha_fin": "2025-01-18T16:30:00Z",
      "horas_estimadas": 3,
      "horas_reales": 2.5,
      "costo_mano_obra": 6000,
      "repuestos": [
        {
          "codigo": "JV-002",
          "nombre": "Junta tapa válvulas Chevrolet",
          "cantidad": 1,
          "precio_unitario": 3500
        },
        {
          "codigo": "SIL-001",
          "nombre": "Silicona alta temperatura",
          "cantidad": 1,
          "precio_unitario": 800
        }
      ],
      "garantia": true,
      "meses_garantia": 6
    },
    {
      "id": "t5",
      "admision_id": "a4",
      "descripcion": "Diagnóstico sistema eléctrico",
      "tipo_trabajo": "diagnóstico",
      "estado": "completado",
      "mecanico": "Pedro López",
      "fecha_inicio": "2025-01-18T12:00:00Z",
      "fecha_fin": "2025-01-18T14:00:00Z",
      "horas_reales": 2,
      "costo_mano_obra": 3000
    },
    {
      "id": "t6",
      "admision_id": "a4",
      "descripcion": "Cambio de alternador",
      "tipo_trabajo": "reparación",
      "estado": "pendiente",
      "mecanico": "Pedro López",
      "horas_estimadas": 2.5,
      "costo_mano_obra": 5000,
      "repuestos": [
        {
          "codigo": "ALT-VW-01",
          "nombre": "Alternador VW Golf 90A",
          "cantidad": 1,
          "precio_unitario": 18000
        }
      ],
      "notas": "Esperando llegada de alternador del proveedor"
    }
  ]
}
```

### Casos de Prueba

#### **Test 1: Crear cliente y vehículo duplicado**
```
INPUT: Intento de crear cliente con teléfono existente
EXPECTED: Error 400 con mensaje "Cliente con este teléfono ya existe"
```

#### **Test 2: Validación de remolque**
```
INPUT: admision.necesita_remolque = true, fecha_remolque = null
EXPECTED: Error 400 "Si necesita remolque, debe especificar fecha"
```

#### **Test 3: Transición de estado inválida**
```
INPUT: Cambiar estado de "listo" a "pendiente"
EXPECTED: Error 400 "Transición de estado no permitida"
```

#### **Test 4: Búsqueda por patente**
```
INPUT: GET /buscar/patente/ABC123
EXPECTED: Retorna vehículo + cliente + todas las admisiones
```

#### **Test 5: Stock mínimo**
```
INPUT: Usar 10 unidades de repuesto con stock_actual=12, stock_minimo=5
EXPECTED: Notificación de stock bajo (2 < 5)
```

---

## 🔟 SEGURIDAD, PRIVACIDAD Y CHECKLIST FINAL

### Protección de Datos del Cliente

**IMPORTANTE:** Este sistema maneja información personal sensible (PII - Personally Identifiable Information). Debe cumplir con:

1. **RGPD / GDPR (Europa)** - Si hay clientes europeos
2. **Ley de Protección de Datos Personales (Argentina)** - Ley 25.326
3. **CCPA (California)** - Si hay clientes en California

**Medidas obligatorias:**

✅ **Encriptación:**
- HTTPS para todas las comunicaciones
- Encriptar documentos en reposo (AES-256)
- Hashing de contraseñas (bcrypt)

✅ **Control de acceso:**
- Roles: Admin, Gerente, Recepcionista, Mecánico
- Permisos granulares por tabla
- Row-level security (RLS) en Supabase

```sql
-- Ejemplo de RLS para que mecánicos solo vean sus trabajos
CREATE POLICY "mechanics_own_jobs" ON repair_jobs
    FOR SELECT
    USING (auth.uid() = mecanico_id);
```

✅ **Auditoría:**
- Log de todos los accesos a datos sensibles
- Registro de cambios (quién, qué, cuándo)
- Retención de logs por 2 años mínimo

✅ **Anonimización:**
- Para reportes y estadísticas, usar datos anonimizados
- No exponer número de documento en logs

✅ **Derecho al olvido:**
```sql
-- Función para anonimizar cliente (no eliminar por integridad)
UPDATE clients SET
    nombre = 'Cliente Anónimo',
    apellido = '',
    email = NULL,
    telefono = 'xxx-xxx-xxxx',
    direccion = NULL,
    numero_documento = NULL,
    notas = '[DATOS ELIMINADOS POR SOLICITUD]'
WHERE id = :cliente_id;
```

### Backups

**Estrategia 3-2-1:**
- 3 copias de los datos
- 2 medios diferentes (disco + cloud)
- 1 copia offsite

**Frecuencia:**
- Base de datos: diaria (automática con Supabase)
- Fotos: semanal (sync a S3 Glacier)
- Configuración: con cada deploy (Git)

**Pruebas de restauración:** Mensual

### Control de Acceso por Roles

| Rol | Permisos |
|-----|----------|
| **Admin** | Todo el sistema |
| **Gerente** | Ver todo, aprobar descuentos >15%, reportes financieros |
| **Recepcionista** | Ingresar vehículos, actualizar clientes, ver estado de trabajos |
| **Mecánico** | Ver trabajos asignados, actualizar estado, agregar diagnósticos |
| **Vendedor** | Ver presupuestos, generar facturas, ver inventario |

```typescript
// Middleware de autorización
function requireRole(roles: string[]) {
  return async (req, res, next) => {
    const userRole = req.user.role;
    if (!roles.includes(userRole)) {
      return res.status(403).json({ error: 'No autorizado' });
    }
    next();
  };
}

// Uso
app.put('/admisiones/:id', requireRole(['admin', 'gerente', 'recepcionista']), ...);
```

### Observaciones Legales

⚠️ **Almacenamiento de documentos de identidad:**
- Requiere consentimiento explícito del cliente
- Solo almacenar si es estrictamente necesario
- Marcar con flag sensible
- Acceso solo a roles autorizados
- Eliminar automáticamente después de X días

```typescript
const consentimiento = {
  cliente_id: 'uuid',
  tipo: 'almacenamiento_documento_identidad',
  texto: 'Autorizo el almacenamiento temporal de copia de mi DNI...',
  aceptado: true,
  fecha_aceptacion: '2025-01-15T10:00:00Z',
  ip: '192.168.1.1',
  firma_digital: 'base64...'
};
```

⚠️ **Fotos del vehículo:**
- Verificar que no incluyan personas
- No capturar matrículas de terceros
- Permiso del cliente para uso interno

### Checklist de Seguridad Pre-Producción

```
□ Variables de entorno protegidas (nunca en código)
□ HTTPS habilitado en todos los endpoints
□ Autenticación implementada correctamente
□ RLS activado en todas las tablas de Supabase
□ Validación de entrada en todas las rutas
□ Rate limiting configurado (max 100 req/min por IP)
□ CORS configurado correctamente (no usar origin: '*' en prod)
□ Sanitización de inputs (evitar SQL injection)
□ Headers de seguridad:
  - X-Frame-Options: DENY
  - X-Content-Type-Options: nosniff
  - Strict-Transport-Security: max-age=31536000
□ Logs no contienen información sensible
□ Backups automáticos configurados
□ Plan de respuesta a incidentes documentado
□ Pruebas de penetración realizadas
□ Términos y condiciones + Política de privacidad publicados
```

---

## 📚 REFERENCIAS Y MODELOS DE DATOS CONSULTADOS

### Repositorios y Recursos Utilizados

1. **[Supabase Postgres Schema Examples](https://supabase.com/docs/guides/database/schema-design)**
   - Útil para diseñar esquemas relacionales con RLS y triggers
   - Proveyó ejemplos de constraints y políticas de seguridad

2. **[React Hook Form + Zod Documentation](https://react-hook-form.com/)**
   - Referencia para validaciones de formularios multi-step
   - Patrones de integración con TypeScript

3. **[Recharts Examples](https://recharts.org/en-US/examples)**
   - Gráficos de barras y pie charts para dashboard de estadísticas
   - Componentes responsivos para visualización de datos

4. **[Workshop Management System ERD Examples (GitHub)](https://github.com/topics/workshop-management)**
   - Inspiración para modelo de datos de talleres mecánicos
   - Relaciones entre vehículos, clientes, trabajos y repuestos

5. **[Shadcn/ui Component Library](https://ui.shadcn.com/)**
   - Sistema de componentes UI con Tailwind CSS
   - Base para formularios accesibles y responsive

---

## 🚀 INSTRUCCIONES DE DEPLOY

### 1. Configuración de Supabase

```bash
# Instalar Supabase CLI
npm install -g supabase

# Login
supabase login

# Inicializar proyecto
supabase init

# Link a proyecto existente
supabase link --project-ref YOUR_PROJECT_REF
```

### 2. Configuración de GitHub Secrets

En GitHub → Settings → Secrets and variables → Actions, agregar:

```
VERCEL_TOKEN=tu_token_de_vercel
VERCEL_ORG_ID=tu_org_id
VERCEL_PROJECT_ID=tu_project_id
SUPABASE_PROJECT_REF=tu_project_ref
SUPABASE_ACCESS_TOKEN=tu_access_token
SUPABASE_DB_PASSWORD=tu_db_password
```

### 3. Deploy Manual

```bash
# Instalar dependencias
npm install

# Build local
npm run build

# Deploy a Supabase
supabase functions deploy server

# Deploy a Vercel
vercel --prod
```

### 4. Deploy Automático

Cada push a `main` o `master` ejecuta el workflow de GitHub Actions automáticamente.

---

## 📞 SOPORTE Y CONTACTO

Para consultas técnicas o implementación:
- 📧 Email: soporte@taller.example.com
- 📱 WhatsApp: +54 11 xxxx-xxxx
- 🌐 Web: https://taller.example.com

---

**Documento generado el 15 de enero de 2025**
**Versión: 1.0**

---

## 🎯 PRÓXIMOS PASOS SUGERIDOS

1. ✅ Implementar autenticación con roles
2. ✅ Agregar módulo de presupuestos PDF
3. ✅ Integrar pasarela de pagos (MercadoPago)
4. ✅ Notificaciones por SMS (Twilio)
5. ✅ App móvil para mecánicos (React Native)
6. ✅ Integración con proveedores de repuestos
7. ✅ Sistema de turnos online
8. ✅ Portal del cliente (seguimiento en tiempo real)
9. ✅ Integración con facturación electrónica (AFIP)
10. ✅ Análisis predictivo de mantenimientos
