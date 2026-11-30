const historyContent =
    document.getElementById("historyContent");

const clearHistory =
    document.getElementById("clearHistory");

const historial =
    JSON.parse(
        localStorage.getItem("examHistory")
    ) || [];

if (historial.length === 0) {

    historyContent.innerHTML = `
        <p class="empty-history">
            No hay intentos registrados.
        </p>
    `;

} else {

    historyContent.innerHTML = `
        <table class="history-table">

            <thead>
                <tr>
                    <th>Fecha</th>
                    <th>Estudiante</th>
                    <th>Examen</th>
                    <th>Aciertos</th>
                    <th>Porcentaje</th>
                    <th>Estado</th>
                </tr>
            </thead>

            <tbody>

                ${historial
                    .slice()
                    .reverse()
                    .map(item => `
                        <tr>
                            <td>${item.fecha}</td>
                            <td>${item.estudiante}</td>
                            <td>${item.examen}</td>
                            <td>${item.correctas}/${item.total}</td>
                            <td>${item.porcentaje}%</td>
                            <td>
                                ${
                                    item.aprobado
                                        ? "✅ Aprobado"
                                        : "❌ No Aprobado"
                                }
                            </td>
                        </tr>
                    `)
                    .join("")}

            </tbody>

        </table>
    `;
}

clearHistory.addEventListener(
    "click",
    () => {

        const confirmacion =
            confirm(
                "¿Desea eliminar todo el historial?"
            );

        if (!confirmacion) return;

        localStorage.removeItem(
            "examHistory"
        );

        location.reload();
    }
);