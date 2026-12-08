// Productos del catálogo de Atlas Repuestos.
// Campos: id, nombre, marca, compatibilidad, categoria (id de categorias.js), imagen, alt.
// Para agregar un repuesto: guardar la foto en src/assets/img/productos/ y copiar un bloque de esta lista.
const productos = [
    {
        id: "disco-freno",
        nombre: "Disco de freno con caliper",
        marca: "Marca por definir",
        compatibilidad: "Consultar por tu modelo",
        categoria: "frenos",
        imagen: "/src/assets/img/productos/disco-freno.svg",
        alt: "Disco de freno perforado con caliper rojo"
    },
    {
        id: "pastillas-freno",
        nombre: "Pastillas de freno",
        marca: "Marca por definir",
        compatibilidad: "Consultar por tu modelo",
        categoria: "frenos",
        imagen: "/src/assets/img/productos/pastillas-freno.svg",
        alt: "Pastillas de freno"
    },
    {
        id: "bujia",
        nombre: "Bujía",
        marca: "Marca por definir",
        compatibilidad: "Consultar por tu modelo",
        categoria: "motor",
        imagen: "/src/assets/img/productos/bujia.svg",
        alt: "Bujía"
    },
    {
        id: "aceite-diesel",
        nombre: "Aceite de motor diésel SAE 15W-40",
        marca: "Motorcraft (Ford)",
        compatibilidad: "Motores diésel Ford Super Duty",
        categoria: "motor",
        imagen: "/src/assets/img/productos/aceite-diesel.svg",
        alt: "Envase de aceite de motor Motorcraft diésel 15W-40"
    },
    {
        id: "filtros",
        nombre: "Filtros de aire",
        marca: "Marca por definir",
        compatibilidad: "Consultar por tu modelo",
        categoria: "motor",
        imagen: "/src/assets/img/productos/filtros.svg",
        alt: "Filtros de aire para motor"
    },
    {
        id: "filtro-aceite",
        nombre: "Filtro de aceite",
        marca: "Marca por definir",
        compatibilidad: "Consultar por tu modelo",
        categoria: "motor",
        imagen: "/src/assets/img/productos/filtro-aceite.svg",
        alt: "Filtro de aceite cilíndrico amarillo"
    },
    {
        id: "bomba-agua",
        nombre: "Bomba de agua",
        marca: "Marca por definir",
        compatibilidad: "Consultar por tu modelo",
        categoria: "motor",
        imagen: "/src/assets/img/productos/bomba-agua.svg",
        alt: "Bomba de agua del motor"
    },
    {
        id: "soporte-motor",
        nombre: "Soporte de motor",
        marca: "Marca por definir",
        compatibilidad: "Consultar por tu modelo",
        categoria: "motor",
        imagen: "/src/assets/img/productos/soporte-motor.svg",
        alt: "Soporte de motor de goma y metal"
    },
    {
        id: "tensor-correa",
        nombre: "Tensor de correa",
        marca: "Marca por definir",
        compatibilidad: "Consultar por tu modelo",
        categoria: "motor",
        imagen: "/src/assets/img/productos/tensor-correa.svg",
        alt: "Tensor de correa con resorte y polea"
    },
    {
        id: "polea",
        nombre: "Polea tensora",
        marca: "Marca por definir",
        compatibilidad: "Consultar por tu modelo",
        categoria: "motor",
        imagen: "/src/assets/img/productos/polea.svg",
        alt: "Polea tensora"
    },
    {
        id: "cuerpo-aceleracion",
        nombre: "Cuerpo de aceleración",
        marca: "Marca por definir",
        compatibilidad: "Consultar por tu modelo",
        categoria: "motor",
        imagen: "/src/assets/img/productos/cuerpo-aceleracion.svg",
        alt: "Cuerpo de aceleración con su empaque"
    },
    {
        id: "metales-bancada",
        nombre: "Metales de bancada (juego)",
        marca: "Marca por definir",
        compatibilidad: "Consultar medida y modelo",
        categoria: "motor",
        imagen: "/src/assets/img/productos/metales-bancada.svg",
        alt: "Juego de metales de bancada"
    },
    {
        id: "balinera",
        nombre: "Balinera (rodamiento)",
        marca: "Marca por definir",
        compatibilidad: "Consultar medida y modelo",
        categoria: "suspension",
        imagen: "/src/assets/img/productos/balinera.svg",
        alt: "Balineras o rodamientos"
    },
    {
        id: "amortiguador",
        nombre: "Amortiguador delantero",
        marca: "Marca por definir",
        compatibilidad: "Consultar por tu modelo",
        categoria: "suspension",
        imagen: "/src/assets/img/productos/amortiguador.svg",
        alt: "Amortiguador delantero"
    },
    {
        id: "bobina-encendido",
        nombre: "Bobina de encendido",
        marca: "Marca por definir",
        compatibilidad: "Consultar por tu modelo",
        categoria: "electrico",
        imagen: "/src/assets/img/productos/bobina-encendido.svg",
        alt: "Bobina de encendido"
    },
    {
        id: "sensor-detonacion",
        nombre: "Sensor de detonación",
        marca: "Marca por definir",
        compatibilidad: "Consultar por tu modelo",
        categoria: "electrico",
        imagen: "/src/assets/img/productos/sensor-detonacion.svg",
        alt: "Sensor de detonación"
    },
    {
        id: "sensor-flujo-aire",
        nombre: "Sensor de flujo de aire",
        marca: "Marca por definir",
        compatibilidad: "Consultar por tu modelo",
        categoria: "electrico",
        imagen: "/src/assets/img/productos/sensor-flujo-aire.svg",
        alt: "Sensor de flujo de aire"
    },
    {
        id: "sensor-aceleracion",
        nombre: "Sensor de aceleración",
        marca: "Marca por definir",
        compatibilidad: "Consultar por tu modelo",
        categoria: "electrico",
        imagen: "/src/assets/img/productos/sensor-aceleracion.svg",
        alt: "Sensor de posición de aceleración"
    },
    {
        id: "sensor-oxigeno",
        nombre: "Sensor de oxígeno",
        marca: "Marca por definir",
        compatibilidad: "Consultar por tu modelo",
        categoria: "electrico",
        imagen: "/src/assets/img/productos/sensor-oxigeno.svg",
        alt: "Sensor de oxígeno con cable"
    },
    {
        id: "sensor-velocidad",
        nombre: "Sensor de velocidad",
        marca: "Marca por definir",
        compatibilidad: "Consultar por tu modelo",
        categoria: "electrico",
        imagen: "/src/assets/img/productos/sensor-velocidad.svg",
        alt: "Sensor de velocidad"
    },
    {
        id: "sensor-leva",
        nombre: "Sensor de leva",
        marca: "Marca por definir",
        compatibilidad: "Consultar por tu modelo",
        categoria: "electrico",
        imagen: "/src/assets/img/productos/sensor-leva.svg",
        alt: "Sensor de posición del árbol de levas"
    },
    {
        id: "termostato",
        nombre: "Carcasa de termostato",
        marca: "Motor diésel/gasolina",
        compatibilidad: "Consultar por tu modelo",
        categoria: "motor",
        imagen: "/src/assets/img/productos/termostato.svg",
        alt: "Carcasa de termostato con sensor y tubos de refrigerante"
    },
    {
        id: "filtro-combustible",
        nombre: "Filtro de combustible",
        marca: "Sakura FS-1912",
        compatibilidad: "Intercambiable con 2L2Z-9155-AB",
        categoria: "motor",
        imagen: "/src/assets/img/productos/filtro-combustible.svg",
        alt: "Filtro de combustible Sakura FS-1912, intercambiable con 2L2Z-9155-AB"
    },
    {
        id: "deposito-refrigerante",
        nombre: "Depósito de refrigerante",
        marca: "Marca por definir",
        compatibilidad: "Consultar por tu modelo",
        categoria: "motor",
        imagen: "/src/assets/img/productos/deposito-refrigerante.svg",
        alt: "Depósito de expansión de refrigerante con tapa"
    },
    {
        id: "bomba-agua-polea",
        nombre: "Bomba de agua con polea",
        marca: "Marca por definir",
        compatibilidad: "Consultar por tu modelo",
        categoria: "motor",
        imagen: "/src/assets/img/productos/bomba-agua-polea.svg",
        alt: "Bomba de agua con polea negra"
    },
    {
        id: "polea-alternador",
        nombre: "Polea de alternador",
        marca: "Marca por definir",
        compatibilidad: "Consultar por tu modelo",
        categoria: "motor",
        imagen: "/src/assets/img/productos/polea-alternador.svg",
        alt: "Polea de alternador de rueda libre"
    },
    {
        id: "tensor-correa-2",
        nombre: "Tensor de correa",
        marca: "Ultra-Power",
        compatibilidad: "Consultar por tu modelo",
        categoria: "motor",
        imagen: "/src/assets/img/productos/tensor-correa-2.svg",
        alt: "Tensor de correa Ultra-Power con polea"
    },
    {
        id: "bujia-autolite",
        nombre: "Bujía Autolite",
        marca: "Autolite",
        compatibilidad: "Consultar por tu modelo",
        categoria: "motor",
        imagen: "/src/assets/img/productos/bujia-autolite.svg",
        alt: "Bujía Autolite"
    },
    {
        id: "alternador",
        nombre: "Alternador",
        marca: "Marca por definir",
        compatibilidad: "Consultar por tu modelo",
        categoria: "electrico",
        imagen: "/src/assets/img/productos/alternador.svg",
        alt: "Alternador con polea de canales"
    },
    {
        id: "alternador-clasico",
        nombre: "Alternador clásico",
        marca: "Marca por definir",
        compatibilidad: "Consultar por tu modelo",
        categoria: "electrico",
        imagen: "/src/assets/img/productos/alternador-clasico.svg",
        alt: "Alternador clásico con polea de una canal"
    },
    {
        id: "switch-encendido",
        nombre: "Switch de encendido",
        marca: "Marca por definir",
        compatibilidad: "Consultar por tu modelo",
        categoria: "electrico",
        imagen: "/src/assets/img/productos/switch-encendido.svg",
        alt: "Switch de encendido"
    },
    {
        id: "brazo-control",
        nombre: "Brazo de control",
        marca: "Marca por definir",
        compatibilidad: "Consultar por tu modelo",
        categoria: "suspension",
        imagen: "/src/assets/img/productos/brazo-control.svg",
        alt: "Brazo de control de suspensión"
    },
    {
        id: "brazo-trasero",
        nombre: "Brazo de suspensión trasero",
        marca: "Marca por definir",
        compatibilidad: "Consultar por tu modelo",
        categoria: "suspension",
        imagen: "/src/assets/img/productos/brazo-trasero.svg",
        alt: "Brazo de suspensión trasero con bujes"
    },
    {
        id: "cremallera",
        nombre: "Cremallera de dirección",
        marca: "Marca por definir",
        compatibilidad: "Consultar por tu modelo",
        categoria: "suspension",
        imagen: "/src/assets/img/productos/cremallera.svg",
        alt: "Cremallera de dirección hidráulica"
    }
];

export default productos;