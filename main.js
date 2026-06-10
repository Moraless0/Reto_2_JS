const estudiantes = [
    { id: 1, nombre: 'Ana', edad: 20 },
    { id: 2, nombre: 'Juan', edad: 22 },
    { id: 3, nombre: 'María', edad: 21 }
];

function buscarEstudiante(id) {
    return new Promise((resolve, reject) => {
        const estudiante = estudiantes.find(est => est.id === id);

        if (estudiante) {
            resolve(estudiante);
        } else {
            reject(`No existe un estudiante con el ID ${id}.`);
        }
    });
}

console.log("Búsqueda del estudiante con ID 2");

buscarEstudiante(2)
    .then(estudiante => {
        console.log(`Nombre: ${estudiante.nombre}, Edad: ${estudiante.edad}`);
    })
    .catch(error => {
        console.log(`Error: ${error}`);
    });

console.log("\nBúsqueda del estudiante con ID 1");

buscarEstudiante(1)
    .then(estudiante => {
        console.log(`Nombre: ${estudiante.nombre}, Edad: ${estudiante.edad}`);
    })
    .catch(error => {
        console.log(`Error: ${error}`);
    });

console.log("\nBúsqueda del estudiante con ID 10");

buscarEstudiante(10)
    .then(estudiante => {
        console.log(`Nombre: ${estudiante.nombre}, Edad: ${estudiante.edad}`);
    })
    .catch(error => {
        console.log(`Error: ${error}`);
    });