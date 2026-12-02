import StudySection from "@/components/StudySection/StudySection";

export default function BasicStructs() {
  return (
    <StudySection
      id="estructuras-basicas"
      title="Estructuras básicas de control de un algoritmo y funciones"
      topics={[
        {
          title: "1. Estructuras secuenciales",
          subsections: [
            {
              title: "Definición y características",
              content:
                "Las estructuras secuenciales son la forma más básica de control en programación y algoritmos, donde cada instrucción se ejecuta una tras otra en orden lineal y estricto, de arriba hacia abajo.",
            },
            {
              title: "Metodología para su diseño",
              content: (
                  <>
                    <p> Para diseñar una estructura secuencial en programacion generalmente se siguen los pasos a continuacion: </p>
                    <ol>
                        <li>
                            Definir entradas y salidas
                            <p>Identificar que datos necesita el programa y que resultado debe entregar

                            </p>

                        </li>
                    </ol>
                  </>
              )
            },
            {
              title: "Aplicaciones en problemas reales",
            },
          ],
        },
      ]}
    />
  );
}
