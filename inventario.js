const productos = [
    { id: 1, nombre: "Ratón Óptico", precio: 20, categoria: "Periféricos", stock: 10 },
    { id: 2, nombre: "Teclado Mecánico", precio: 50, categoria: "Periféricos", stock: 5 },
    { id: 3, nombre: "Monitor 24 pulgadas", precio: 150, categoria: "Monitores", stock: 3 },
    { id: 4, nombre: "Cable HDMI", precio: 10, categoria: "Accesorios", stock: 20 },
    { id: 5, nombre: "Audífonos Inalámbricos", precio: 30, categoria: "Audio", stock: 15 },
    { id: 6, nombre: "Silla Ergonómica", precio: 100, categoria: "Mobiliario", stock: 4 },
    { id: 7, nombre: "Escritorio Gamer", precio: 120, categoria: "Mobiliario", stock: 2 },
    { id: 8, nombre: "Cámara Web HD", precio: 60, categoria: "Video", stock: 8 },
    { id: 9, nombre: "Micrófono Condensador", precio: 80, categoria: "Audio", stock: 6 },
    { id: 10, nombre: "Memoria USB 32GB", precio: 15, categoria: "Almacenamiento", stock: 30 },
    { id: 11, nombre: "Disco Duro 1TB", precio: 90, categoria: "Almacenamiento", stock: 10 },
    { id: 12, nombre: "Memoria RAM 8GB", precio: 40, categoria: "Componentes", stock: 12 },
    { id: 13, nombre: "Tarjeta Gráfica RTX 3060", precio: 600, categoria: "Componentes", stock: 2 },
    { id: 14, nombre: "Placa Base ATX", precio: 110, categoria: "Componentes", stock: 5 },
    { id: 15, nombre: "Fuente de Poder 650W", precio: 70, categoria: "Componentes", stock: 7 },
    { id: 16, nombre: "Ventilador RGB", precio: 12, categoria: "Componentes", stock: 25 },
    { id: 17, nombre: "Pasta Térmica", precio: 8, categoria: "Accesorios", stock: 40 },
    { id: 18, nombre: "Router Wi-Fi", precio: 45, categoria: "Redes", stock: 10 },
    { id: 19, nombre: "Switch 5 puertos", precio: 35, categoria: "Redes", stock: 8 },
    { id: 20, nombre: "Repetidor de Señal", precio: 25, categoria: "Redes", stock: 15 }
];



console.log("--- 1. FOREACH ---");

productos.forEach(function(producto) {
    console.log("Tradicional:", producto.nombre);
});

productos.forEach(producto => console.log("Flecha:", producto.nombre));

console.log("\n--- 2. MAP ---");

const etiquetas = productos.map(p => `PRODUCTO: ${p.nombre} - $${p.precio.toFixed(2)}`);
console.log(etiquetas);

console.log("\n--- 3. FILTER ---");

const componentesDisponibles = productos.filter(p => p.categoria === "Componentes" && p.stock > 0);
console.log(componentesDisponibles);

console.log("\n--- 4. FIND ---");

const productoEncontrado = productos.find(p => p.id === 13);
console.log("Producto ID 13:", productoEncontrado);

console.log("\n--- 5. REDUCE ---");

const valorTotalInventario = productos.reduce((acumulador, p) => acumulador + (p.precio * p.stock), 0);
console.log(`Valor total del inventario: $${valorTotalInventario}`);

console.log("\n--- 6. SOME ---");

const hayProductoCaro = productos.some(p => p.precio > 500);
console.log(`¿Hay algún producto de más de $500?: ${hayProductoCaro}`);

console.log("\n--- FASE 3: CONTEXTO THIS EN FUNCIONES FLECHA ---");

const productoPrueba = {
    id: 99,
    nombre: "Tablet Digitalizadora",
    precio: 200,
    // Intentando usar this en una arrow function
    mostrarNombreFlecha: () => {
        console.log("Nombre desde arrow function:", this.nombre); 
    }
};

productoPrueba.mostrarNombreFlecha();
