const express = require("express");
const app = express();
app.use(express.json());

// ──────────────────────────────────────────────
//  BASE DE DATOS SIMULADA (75 productos retail)
// ──────────────────────────────────────────────
const productos = [
  { sku:"P001", nombre:"Arroz Extra 1kg",        categoria:"Abarrotes",   stock_actual:45, stock_minimo:30, fecha_ingreso:"2024-06-10", precio_compra:2.50,  proveedor:"Distribuidora Norte", email_proveedor:"norte@gmail.com" },
  { sku:"P002", nombre:"Arroz Extra 5kg",         categoria:"Abarrotes",   stock_actual:8,  stock_minimo:20, fecha_ingreso:"2024-04-05", precio_compra:11.00, proveedor:"Distribuidora Norte", email_proveedor:"norte@gmail.com" },
  { sku:"P003", nombre:"Aceite Vegetal 1L",       categoria:"Abarrotes",   stock_actual:22, stock_minimo:25, fecha_ingreso:"2024-05-20", precio_compra:4.80,  proveedor:"Aceites del Sur",     email_proveedor:"sur_aceites@gmail.com" },
  { sku:"P004", nombre:"Aceite Vegetal 5L",       categoria:"Abarrotes",   stock_actual:30, stock_minimo:15, fecha_ingreso:"2024-07-01", precio_compra:22.00, proveedor:"Aceites del Sur",     email_proveedor:"sur_aceites@gmail.com" },
  { sku:"P005", nombre:"Azúcar Blanca 1kg",       categoria:"Abarrotes",   stock_actual:5,  stock_minimo:40, fecha_ingreso:"2024-03-15", precio_compra:2.20,  proveedor:"Azucarera Lima",      email_proveedor:"azucarera@gmail.com" },
  { sku:"P006", nombre:"Azúcar Rubia 1kg",        categoria:"Abarrotes",   stock_actual:60, stock_minimo:35, fecha_ingreso:"2024-07-10", precio_compra:2.10,  proveedor:"Azucarera Lima",      email_proveedor:"azucarera@gmail.com" },
  { sku:"P007", nombre:"Sal de Mesa 500g",        categoria:"Abarrotes",   stock_actual:70, stock_minimo:50, fecha_ingreso:"2024-08-01", precio_compra:0.80,  proveedor:"Sal Peru",            email_proveedor:"salperu@gmail.com" },
  { sku:"P008", nombre:"Fideos Spaghetti 500g",   categoria:"Abarrotes",   stock_actual:12, stock_minimo:40, fecha_ingreso:"2024-04-20", precio_compra:1.90,  proveedor:"Pasta Lima",          email_proveedor:"pastalima@gmail.com" },
  { sku:"P009", nombre:"Fideos Codos 500g",       categoria:"Abarrotes",   stock_actual:38, stock_minimo:35, fecha_ingreso:"2024-06-25", precio_compra:1.80,  proveedor:"Pasta Lima",          email_proveedor:"pastalima@gmail.com" },
  { sku:"P010", nombre:"Harina Sin Preparar 1kg", categoria:"Abarrotes",   stock_actual:25, stock_minimo:30, fecha_ingreso:"2024-05-15", precio_compra:2.30,  proveedor:"Molinos SA",          email_proveedor:"molinos@gmail.com" },
  { sku:"P011", nombre:"Leche Evaporada 400g",    categoria:"Lácteos",     stock_actual:55, stock_minimo:45, fecha_ingreso:"2024-07-20", precio_compra:2.60,  proveedor:"Gloria SA",           email_proveedor:"gloria@gmail.com" },
  { sku:"P012", nombre:"Leche UHT 1L",            categoria:"Lácteos",     stock_actual:10, stock_minimo:30, fecha_ingreso:"2024-05-01", precio_compra:3.20,  proveedor:"Gloria SA",           email_proveedor:"gloria@gmail.com" },
  { sku:"P013", nombre:"Mantequilla 100g",        categoria:"Lácteos",     stock_actual:18, stock_minimo:20, fecha_ingreso:"2024-06-30", precio_compra:3.80,  proveedor:"Laive SA",            email_proveedor:"laive@gmail.com" },
  { sku:"P014", nombre:"Yogurt Natural 1L",       categoria:"Lácteos",     stock_actual:20, stock_minimo:15, fecha_ingreso:"2024-08-05", precio_compra:4.50,  proveedor:"Laive SA",            email_proveedor:"laive@gmail.com" },
  { sku:"P015", nombre:"Queso Fresco 250g",       categoria:"Lácteos",     stock_actual:7,  stock_minimo:12, fecha_ingreso:"2024-07-15", precio_compra:5.20,  proveedor:"Laive SA",            email_proveedor:"laive@gmail.com" },
  { sku:"P016", nombre:"Huevos Blancos x6",       categoria:"Huevos",      stock_actual:35, stock_minimo:30, fecha_ingreso:"2024-08-10", precio_compra:3.50,  proveedor:"Avícola Central",     email_proveedor:"avicola@gmail.com" },
  { sku:"P017", nombre:"Huevos Blancos x12",      categoria:"Huevos",      stock_actual:15, stock_minimo:25, fecha_ingreso:"2024-07-25", precio_compra:6.80,  proveedor:"Avícola Central",     email_proveedor:"avicola@gmail.com" },
  { sku:"P018", nombre:"Huevos Rosados x6",       categoria:"Huevos",      stock_actual:22, stock_minimo:20, fecha_ingreso:"2024-08-01", precio_compra:3.70,  proveedor:"Avícola Central",     email_proveedor:"avicola@gmail.com" },
  { sku:"P019", nombre:"Pollo Entero x kg",       categoria:"Carnes",      stock_actual:18, stock_minimo:20, fecha_ingreso:"2024-08-12", precio_compra:7.50,  proveedor:"Carnes Frescas",      email_proveedor:"carnes@gmail.com" },
  { sku:"P020", nombre:"Pechuga Pollo x kg",      categoria:"Carnes",      stock_actual:5,  stock_minimo:15, fecha_ingreso:"2024-08-10", precio_compra:9.80,  proveedor:"Carnes Frescas",      email_proveedor:"carnes@gmail.com" },
  { sku:"P021", nombre:"Carne Molida x kg",       categoria:"Carnes",      stock_actual:12, stock_minimo:10, fecha_ingreso:"2024-08-11", precio_compra:14.00, proveedor:"Carnes Frescas",      email_proveedor:"carnes@gmail.com" },
  { sku:"P022", nombre:"Atún en Agua 170g",       categoria:"Conservas",   stock_actual:40, stock_minimo:35, fecha_ingreso:"2024-06-05", precio_compra:3.10,  proveedor:"Mar SA",              email_proveedor:"marsa@gmail.com" },
  { sku:"P023", nombre:"Sardina en Tomate 425g",  categoria:"Conservas",   stock_actual:28, stock_minimo:30, fecha_ingreso:"2024-05-10", precio_compra:2.40,  proveedor:"Mar SA",              email_proveedor:"marsa@gmail.com" },
  { sku:"P024", nombre:"Tomate en Trozos 400g",   categoria:"Conservas",   stock_actual:32, stock_minimo:25, fecha_ingreso:"2024-07-08", precio_compra:2.20,  proveedor:"Alicorp",             email_proveedor:"alicorp@gmail.com" },
  { sku:"P025", nombre:"Frijoles Negros 400g",    categoria:"Conservas",   stock_actual:9,  stock_minimo:20, fecha_ingreso:"2024-04-15", precio_compra:2.80,  proveedor:"Alicorp",             email_proveedor:"alicorp@gmail.com" },
  { sku:"P026", nombre:"Garbanzos 400g",          categoria:"Conservas",   stock_actual:20, stock_minimo:18, fecha_ingreso:"2024-06-20", precio_compra:2.90,  proveedor:"Alicorp",             email_proveedor:"alicorp@gmail.com" },
  { sku:"P027", nombre:"Salsa de Tomate 200g",    categoria:"Condimentos",  stock_actual:50, stock_minimo:40, fecha_ingreso:"2024-07-05", precio_compra:1.50,  proveedor:"Alicorp",             email_proveedor:"alicorp@gmail.com" },
  { sku:"P028", nombre:"Mayonesa 100g",           categoria:"Condimentos",  stock_actual:14, stock_minimo:35, fecha_ingreso:"2024-05-25", precio_compra:1.80,  proveedor:"Alicorp",             email_proveedor:"alicorp@gmail.com" },
  { sku:"P029", nombre:"Mostaza 200g",            categoria:"Condimentos",  stock_actual:27, stock_minimo:25, fecha_ingreso:"2024-06-15", precio_compra:2.10,  proveedor:"Alicorp",             email_proveedor:"alicorp@gmail.com" },
  { sku:"P030", nombre:"Ketchup 400g",            categoria:"Condimentos",  stock_actual:22, stock_minimo:20, fecha_ingreso:"2024-07-18", precio_compra:3.20,  proveedor:"Alicorp",             email_proveedor:"alicorp@gmail.com" },
  { sku:"P031", nombre:"Detergente Ariel 1kg",    categoria:"Limpieza",    stock_actual:16, stock_minimo:20, fecha_ingreso:"2024-06-01", precio_compra:8.50,  proveedor:"Procter SA",          email_proveedor:"procter@gmail.com" },
  { sku:"P032", nombre:"Detergente Ace 500g",     categoria:"Limpieza",    stock_actual:30, stock_minimo:25, fecha_ingreso:"2024-07-22", precio_compra:4.20,  proveedor:"Procter SA",          email_proveedor:"procter@gmail.com" },
  { sku:"P033", nombre:"Jabón Bolivar 240g",      categoria:"Limpieza",    stock_actual:45, stock_minimo:40, fecha_ingreso:"2024-08-03", precio_compra:1.80,  proveedor:"Unilever",            email_proveedor:"unilever@gmail.com" },
  { sku:"P034", nombre:"Lavavajillas Don Limpio", categoria:"Limpieza",    stock_actual:8,  stock_minimo:30, fecha_ingreso:"2024-04-10", precio_compra:2.50,  proveedor:"Procter SA",          email_proveedor:"procter@gmail.com" },
  { sku:"P035", nombre:"Lejía 500ml",             categoria:"Limpieza",    stock_actual:38, stock_minimo:35, fecha_ingreso:"2024-07-30", precio_compra:1.90,  proveedor:"Clorox Peru",         email_proveedor:"clorox@gmail.com" },
  { sku:"P036", nombre:"Desinfectante 1L",        categoria:"Limpieza",    stock_actual:12, stock_minimo:20, fecha_ingreso:"2024-06-12", precio_compra:3.80,  proveedor:"Clorox Peru",         email_proveedor:"clorox@gmail.com" },
  { sku:"P037", nombre:"Papel Higiénico x4",      categoria:"Higiene",     stock_actual:28, stock_minimo:25, fecha_ingreso:"2024-07-14", precio_compra:4.50,  proveedor:"Kimberly Clark",      email_proveedor:"kimberly@gmail.com" },
  { sku:"P038", nombre:"Papel Higiénico x12",     categoria:"Higiene",     stock_actual:6,  stock_minimo:15, fecha_ingreso:"2024-05-05", precio_compra:12.00, proveedor:"Kimberly Clark",      email_proveedor:"kimberly@gmail.com" },
  { sku:"P039", nombre:"Jabón Líquido 250ml",     categoria:"Higiene",     stock_actual:22, stock_minimo:20, fecha_ingreso:"2024-07-28", precio_compra:3.20,  proveedor:"Unilever",            email_proveedor:"unilever@gmail.com" },
  { sku:"P040", nombre:"Shampoo 400ml",           categoria:"Higiene",     stock_actual:10, stock_minimo:15, fecha_ingreso:"2024-06-08", precio_compra:6.80,  proveedor:"Unilever",            email_proveedor:"unilever@gmail.com" },
  { sku:"P041", nombre:"Acondicionador 400ml",    categoria:"Higiene",     stock_actual:8,  stock_minimo:12, fecha_ingreso:"2024-06-08", precio_compra:7.20,  proveedor:"Unilever",            email_proveedor:"unilever@gmail.com" },
  { sku:"P042", nombre:"Pasta Dental 75ml",       categoria:"Higiene",     stock_actual:30, stock_minimo:25, fecha_ingreso:"2024-07-20", precio_compra:2.90,  proveedor:"Colgate SA",          email_proveedor:"colgate@gmail.com" },
  { sku:"P043", nombre:"Cepillo Dental",          categoria:"Higiene",     stock_actual:18, stock_minimo:20, fecha_ingreso:"2024-07-10", precio_compra:2.50,  proveedor:"Colgate SA",          email_proveedor:"colgate@gmail.com" },
  { sku:"P044", nombre:"Desodorante Rexona",      categoria:"Higiene",     stock_actual:14, stock_minimo:15, fecha_ingreso:"2024-06-18", precio_compra:5.80,  proveedor:"Unilever",            email_proveedor:"unilever@gmail.com" },
  { sku:"P045", nombre:"Galletas Oreo 117g",      categoria:"Snacks",      stock_actual:35, stock_minimo:30, fecha_ingreso:"2024-07-25", precio_compra:2.80,  proveedor:"Nabisco",             email_proveedor:"nabisco@gmail.com" },
  { sku:"P046", nombre:"Galletas Soda 200g",      categoria:"Snacks",      stock_actual:42, stock_minimo:35, fecha_ingreso:"2024-08-02", precio_compra:1.90,  proveedor:"Victoria",            email_proveedor:"victoria@gmail.com" },
  { sku:"P047", nombre:"Chifles 100g",            categoria:"Snacks",      stock_actual:55, stock_minimo:40, fecha_ingreso:"2024-08-08", precio_compra:1.50,  proveedor:"Snacks Peru",         email_proveedor:"snacks@gmail.com" },
  { sku:"P048", nombre:"Papas Fritas 100g",       categoria:"Snacks",      stock_actual:48, stock_minimo:35, fecha_ingreso:"2024-08-05", precio_compra:2.20,  proveedor:"Snacks Peru",         email_proveedor:"snacks@gmail.com" },
  { sku:"P049", nombre:"Maíz Cancha 250g",        categoria:"Snacks",      stock_actual:33, stock_minimo:30, fecha_ingreso:"2024-07-18", precio_compra:1.80,  proveedor:"Snacks Peru",         email_proveedor:"snacks@gmail.com" },
  { sku:"P050", nombre:"Chocolate Sublime",       categoria:"Snacks",      stock_actual:60, stock_minimo:45, fecha_ingreso:"2024-08-09", precio_compra:1.20,  proveedor:"Nestlé",              email_proveedor:"nestle@gmail.com" },
  { sku:"P051", nombre:"Gaseosa Cola 1.5L",       categoria:"Bebidas",     stock_actual:20, stock_minimo:25, fecha_ingreso:"2024-07-12", precio_compra:3.50,  proveedor:"Coca Cola",           email_proveedor:"cocacola@gmail.com" },
  { sku:"P052", nombre:"Gaseosa Cola 500ml",      categoria:"Bebidas",     stock_actual:48, stock_minimo:40, fecha_ingreso:"2024-08-01", precio_compra:1.80,  proveedor:"Coca Cola",           email_proveedor:"cocacola@gmail.com" },
  { sku:"P053", nombre:"Agua Mineral 625ml",      categoria:"Bebidas",     stock_actual:65, stock_minimo:50, fecha_ingreso:"2024-08-10", precio_compra:1.20,  proveedor:"San Luis",            email_proveedor:"sanluis@gmail.com" },
  { sku:"P054", nombre:"Agua Mineral 1L",         categoria:"Bebidas",     stock_actual:40, stock_minimo:35, fecha_ingreso:"2024-08-07", precio_compra:1.80,  proveedor:"San Luis",            email_proveedor:"sanluis@gmail.com" },
  { sku:"P055", nombre:"Jugo Pulp Naranja 500ml", categoria:"Bebidas",     stock_actual:10, stock_minimo:20, fecha_ingreso:"2024-07-05", precio_compra:3.20,  proveedor:"Coca Cola",           email_proveedor:"cocacola@gmail.com" },
  { sku:"P056", nombre:"Té Helado 500ml",         categoria:"Bebidas",     stock_actual:26, stock_minimo:25, fecha_ingreso:"2024-07-30", precio_compra:2.80,  proveedor:"AJE Group",           email_proveedor:"aje@gmail.com" },
  { sku:"P057", nombre:"Cerveza Pilsen 620ml",    categoria:"Bebidas",     stock_actual:22, stock_minimo:20, fecha_ingreso:"2024-07-22", precio_compra:3.80,  proveedor:"Backus",              email_proveedor:"backus@gmail.com" },
  { sku:"P058", nombre:"Cerveza Cristal 355ml",   categoria:"Bebidas",     stock_actual:30, stock_minimo:25, fecha_ingreso:"2024-07-28", precio_compra:2.50,  proveedor:"Backus",              email_proveedor:"backus@gmail.com" },
  { sku:"P059", nombre:"Pan de Molde Integral",   categoria:"Panadería",   stock_actual:4,  stock_minimo:15, fecha_ingreso:"2024-08-11", precio_compra:4.50,  proveedor:"Bimbo",               email_proveedor:"bimbo@gmail.com" },
  { sku:"P060", nombre:"Pan de Molde Blanco",     categoria:"Panadería",   stock_actual:11, stock_minimo:18, fecha_ingreso:"2024-08-11", precio_compra:3.80,  proveedor:"Bimbo",               email_proveedor:"bimbo@gmail.com" },
  { sku:"P061", nombre:"Café Nescafé 50g",        categoria:"Cafetería",   stock_actual:18, stock_minimo:20, fecha_ingreso:"2024-07-01", precio_compra:5.50,  proveedor:"Nestlé",              email_proveedor:"nestle@gmail.com" },
  { sku:"P062", nombre:"Café Kirma 250g",         categoria:"Cafetería",   stock_actual:14, stock_minimo:15, fecha_ingreso:"2024-07-10", precio_compra:8.50,  proveedor:"Kirma SA",            email_proveedor:"kirma@gmail.com" },
  { sku:"P063", nombre:"Té Herbal x20 sobres",    categoria:"Cafetería",   stock_actual:25, stock_minimo:20, fecha_ingreso:"2024-06-28", precio_compra:3.20,  proveedor:"Herbi SA",            email_proveedor:"herbi@gmail.com" },
  { sku:"P064", nombre:"Milo 400g",               categoria:"Cafetería",   stock_actual:9,  stock_minimo:12, fecha_ingreso:"2024-06-15", precio_compra:9.80,  proveedor:"Nestlé",              email_proveedor:"nestle@gmail.com" },
  { sku:"P065", nombre:"Avena Tres Ositos 400g",  categoria:"Cereales",    stock_actual:22, stock_minimo:20, fecha_ingreso:"2024-07-20", precio_compra:3.50,  proveedor:"3 Ositos",            email_proveedor:"3ositos@gmail.com" },
  { sku:"P066", nombre:"Granola 500g",            categoria:"Cereales",    stock_actual:10, stock_minimo:12, fecha_ingreso:"2024-06-22", precio_compra:6.80,  proveedor:"Granix",              email_proveedor:"granix@gmail.com" },
  { sku:"P067", nombre:"Lentejas 500g",           categoria:"Granos",      stock_actual:30, stock_minimo:25, fecha_ingreso:"2024-07-15", precio_compra:2.80,  proveedor:"Alicorp",             email_proveedor:"alicorp@gmail.com" },
  { sku:"P068", nombre:"Quinua 500g",             categoria:"Granos",      stock_actual:8,  stock_minimo:15, fecha_ingreso:"2024-06-05", precio_compra:5.50,  proveedor:"Quinua Peru",         email_proveedor:"quinuaperu@gmail.com" },
  { sku:"P069", nombre:"Kiwicha 500g",            categoria:"Granos",      stock_actual:12, stock_minimo:12, fecha_ingreso:"2024-06-10", precio_compra:4.80,  proveedor:"Andean Foods",        email_proveedor:"andean@gmail.com" },
  { sku:"P070", nombre:"Maíz Morado 500g",        categoria:"Granos",      stock_actual:16, stock_minimo:15, fecha_ingreso:"2024-07-08", precio_compra:3.20,  proveedor:"Andean Foods",        email_proveedor:"andean@gmail.com" },
  { sku:"P071", nombre:"Vinagre Blanco 500ml",    categoria:"Condimentos",  stock_actual:24, stock_minimo:20, fecha_ingreso:"2024-07-12", precio_compra:2.10,  proveedor:"Alicorp",             email_proveedor:"alicorp@gmail.com" },
  { sku:"P072", nombre:"Aceite de Oliva 250ml",   categoria:"Condimentos",  stock_actual:6,  stock_minimo:10, fecha_ingreso:"2024-05-20", precio_compra:8.50,  proveedor:"Goya Foods",          email_proveedor:"goya@gmail.com" },
  { sku:"P073", nombre:"Sillao 150ml",            categoria:"Condimentos",  stock_actual:28, stock_minimo:25, fecha_ingreso:"2024-07-25", precio_compra:2.30,  proveedor:"Alicorp",             email_proveedor:"alicorp@gmail.com" },
  { sku:"P074", nombre:"Ají Molido 200g",         categoria:"Condimentos",  stock_actual:20, stock_minimo:20, fecha_ingreso:"2024-07-18", precio_compra:2.80,  proveedor:"Alicorp",             email_proveedor:"alicorp@gmail.com" },
  { sku:"P075", nombre:"Comino Molido 50g",       categoria:"Condimentos",  stock_actual:35, stock_minimo:30, fecha_ingreso:"2024-08-01", precio_compra:1.50,  proveedor:"Alicorp",             email_proveedor:"alicorp@gmail.com" },
];

// ── HELPERS ──────────────────────────────────────────────────────────────────
function calcularDias(fecha) {
  return Math.floor((new Date() - new Date(fecha)) / (1000 * 60 * 60 * 24));
}
function estadoFIFO(fecha) {
  const dias = calcularDias(fecha);
  if (dias > 60) return "VENCIDO";
  if (dias > 30) return "PROXIMO";
  return "OK";
}
function estadoStock(actual, minimo) {
  if (actual < minimo) return "CRITICO";
  if (actual < minimo * 1.3) return "BAJO";
  return "NORMAL";
}
function enriquecerProducto(p) {
  const dias = calcularDias(p.fecha_ingreso);
  return {
    ...p,
    valor_stock: +(p.stock_actual * p.precio_compra).toFixed(2),
    dias_en_almacen: dias,
    estado_fifo: estadoFIFO(p.fecha_ingreso),
    alerta_stock: estadoStock(p.stock_actual, p.stock_minimo),
    cantidad_sugerida_reponer: Math.max(0, p.stock_minimo * 2 - p.stock_actual),
  };
}

// ── RUTAS ─────────────────────────────────────────────────────────────────────

// GET /inventario — todos los productos
app.get("/inventario", (req, res) => {
  const { categoria, alerta, fifo } = req.query;
  let data = productos.map(enriquecerProducto);
  if (categoria) data = data.filter(p => p.categoria.toLowerCase() === categoria.toLowerCase());
  if (alerta)    data = data.filter(p => p.alerta_stock === alerta.toUpperCase());
  if (fifo)      data = data.filter(p => p.estado_fifo === fifo.toUpperCase());
  res.json({ total: data.length, productos: data });
});

// GET /inventario/:sku — producto por SKU
app.get("/inventario/:sku", (req, res) => {
  const p = productos.find(x => x.sku === req.params.sku.toUpperCase());
  if (!p) return res.status(404).json({ error: "Producto no encontrado" });
  res.json(enriquecerProducto(p));
});

// GET /alertas — solo productos con alerta CRITICO o BAJO
app.get("/alertas", (req, res) => {
  const criticos = productos.map(enriquecerProducto).filter(p => p.alerta_stock !== "NORMAL");
  const resumen = {
    total_alertas: criticos.length,
    criticos: criticos.filter(p => p.alerta_stock === "CRITICO").length,
    bajos:    criticos.filter(p => p.alerta_stock === "BAJO").length,
    productos: criticos.sort((a, b) => a.stock_actual - b.stock_actual),
  };
  res.json(resumen);
});

// GET /fifo — productos ordenados por fecha de ingreso (más antiguos primero)
app.get("/fifo", (req, res) => {
  const data = productos
    .map(enriquecerProducto)
    .sort((a, b) => b.dias_en_almacen - a.dias_en_almacen);
  const vencidos = data.filter(p => p.estado_fifo === "VENCIDO");
  const proximos = data.filter(p => p.estado_fifo === "PROXIMO");
  res.json({ vencidos_fifo: vencidos.length, proximos_fifo: proximos.length, productos: data });
});

// GET /kpis — métricas para el dashboard
app.get("/kpis", (req, res) => {
  const data = productos.map(enriquecerProducto);
  const criticos = data.filter(p => p.alerta_stock === "CRITICO");
  const bajos    = data.filter(p => p.alerta_stock === "BAJO");
  const fifoVenc = data.filter(p => p.estado_fifo === "VENCIDO");
  const valorTotal = data.reduce((s, p) => s + p.valor_stock, 0);
  const valorEnRiesgo = criticos.reduce((s, p) => s + p.valor_stock, 0);
  const categorias = [...new Set(data.map(p => p.categoria))].map(cat => ({
    categoria: cat,
    productos: data.filter(p => p.categoria === cat).length,
    alertas:   data.filter(p => p.categoria === cat && p.alerta_stock !== "NORMAL").length,
  }));
  res.json({
    timestamp: new Date().toISOString(),
    total_skus: data.length,
    alertas_criticas: criticos.length,
    alertas_bajas: bajos.length,
    fifo_vencidos: fifoVenc.length,
    valor_total_stock_soles: +valorTotal.toFixed(2),
    valor_en_riesgo_soles: +valorEnRiesgo.toFixed(2),
    dias_promedio_almacen: +(data.reduce((s,p) => s + p.dias_en_almacen, 0) / data.length).toFixed(1),
    categorias,
    top5_criticos: criticos.slice(0, 5).map(p => ({ sku: p.sku, nombre: p.nombre, stock_actual: p.stock_actual, stock_minimo: p.stock_minimo })),
  });
});

// GET /reposicion — lista de productos a reponer con datos del proveedor
app.get("/reposicion", (req, res) => {
  const lista = productos
    .map(enriquecerProducto)
    .filter(p => p.alerta_stock !== "NORMAL")
    .map(p => ({
      sku: p.sku,
      nombre: p.nombre,
      categoria: p.categoria,
      stock_actual: p.stock_actual,
      stock_minimo: p.stock_minimo,
      cantidad_sugerida: p.cantidad_sugerida_reponer,
      costo_estimado: +(p.cantidad_sugerida_reponer * p.precio_compra).toFixed(2),
      proveedor: p.proveedor,
      email_proveedor: p.email_proveedor,
      urgencia: p.alerta_stock,
    }));
  res.json({ total: lista.length, lista });
});

// PUT /inventario/:sku — actualizar stock (simula entrada/salida de mercadería)
app.put("/inventario/:sku", (req, res) => {
  const idx = productos.findIndex(x => x.sku === req.params.sku.toUpperCase());
  if (idx === -1) return res.status(404).json({ error: "Producto no encontrado" });
  const { stock_actual, fecha_ingreso } = req.body;
  if (stock_actual !== undefined) productos[idx].stock_actual = stock_actual;
  if (fecha_ingreso !== undefined) productos[idx].fecha_ingreso = fecha_ingreso;
  res.json({ mensaje: "Producto actualizado", producto: enriquecerProducto(productos[idx]) });
});

// ── INICIO ────────────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`✅ API Almacén corriendo en puerto ${PORT}`));
