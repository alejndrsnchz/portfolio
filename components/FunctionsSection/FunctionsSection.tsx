import StudySection from "@/components/StudySection/StudySection";

export default function FunctionsSection() {
  return (
    <StudySection
      id="uso-de-funciones"
      title="Uso de funciones"
      topics={[
        {
          title: "1. Definición y propósito",
          subsections: [
            {
              title: "¿Qué es una función?",
              content:
                "Una función es un bloque de instrucciones con nombre que realiza una tarea específica. Puede recibir datos, procesarlos y devolver un resultado para que el algoritmo principal lo utilice.",
            },
          ],
        },
        {
          title: "2. Parámetros y retorno de valores",
          subsections: [
            {
              title: "Parámetros",
              content:
                "Los parámetros son los datos que recibe la función para realizar su tarea. Se indican en su definición y se les asignan valores al invocarla.",
            },
            {
              title: "Valor de retorno",
              content:
                "El valor de retorno es el resultado que la función entrega al terminar. El algoritmo que la llamó puede guardarlo en una variable o usarlo en una expresión.",
            },
            {
              title: "Ejemplo en PSeInt",
              content: (
                <pre>
                  <code>{`Funcion resultado <- Doble(numero)
    resultado <- numero * 2
FinFuncion

Proceso Principal
    valor <- Doble(5)
FinProceso`}</code>
                </pre>
              ),
            },
          ],
        },
        {
          title: "3. Ejecución y flujo",
          subsections: [
            {
              title: "Cómo se invoca una función",
              content: (
                <ol>
                  <li>El algoritmo principal llama a la función.</li>
                  <li>La función recibe los argumentos en sus parámetros.</li>
                  <li>Ejecuta sus instrucciones y calcula el resultado.</li>
                  <li>Devuelve el resultado y continúa el algoritmo principal.</li>
                </ol>
              ),
            },
          ],
        },
        {
          title: "4. Ventajas de modularizar",
          subsections: [
            {
              title: "¿Por qué usar funciones?",
              content: (
                <ul>
                  <li>Dividen un problema en tareas más pequeñas.</li>
                  <li>Permiten reutilizar instrucciones sin duplicarlas.</li>
                  <li>Facilitan probar, corregir y mantener el algoritmo.</li>
                  <li>Hacen más claro el propósito de cada bloque.</li>
                </ul>
              ),
            },
          ],
        },
      ]}
    />
  );
}
