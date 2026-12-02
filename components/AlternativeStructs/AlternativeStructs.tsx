import StudySection from "@/components/StudySection/StudySection";

export default function AlternativeStructs() {
  return (
    <StudySection
      id="estructuras-alternativas"
      title="Estructuras alternativas"
      topics={[
        {
          title: "1. Estructura simple (Si...Entonces)",
          subsections: [
            {
              title: "Definición y funcionamiento",
              content:
                "Evalúa una condición y ejecuta un bloque de instrucciones solo cuando el resultado es verdadero. Si es falso, continúa después de la estructura.",
            },
            {
              title: "Sintaxis en PSeInt",
              content: (
                <pre>
                  <code>{`Si condicion Entonces
    instrucciones
FinSi`}</code>
                </pre>
              ),
            },
            {
              title: "Diagrama de flujo y aplicación",
              content: (
                <>
                  <p>
                    En el diagrama, la condición se representa con un rombo. La
                    rama verdadera ejecuta las instrucciones y luego continúa;
                    la rama falsa las omite.
                  </p>
                  <p>
                    Se usa cuando una acción depende de que se cumpla una
                    condición, como aplicar un descuento si una compra supera
                    cierto monto.
                  </p>
                </>
              ),
            },
          ],
        },
        {
          title: "2. Estructura doble (Si...Entonces...SiNo)",
          subsections: [
            {
              title: "Definición y funcionamiento",
              content:
                "Selecciona entre dos caminos: ejecuta un bloque si la condición es verdadera y otro bloque alternativo si es falsa.",
            },
            {
              title: "Sintaxis en PSeInt",
              content: (
                <pre>
                  <code>{`Si condicion Entonces
    instrucciones_si_verdadero
SiNo
    instrucciones_si_falso
FinSi`}</code>
                </pre>
              ),
            },
            {
              title: "Diagrama de flujo y aplicación",
              content: (
                <>
                  <p>
                    El rombo de decisión se divide en dos ramas, una para cada
                    resultado. Ambas rutas se unen después de ejecutar su
                    bloque.
                  </p>
                  <p>
                    Por ejemplo, permite determinar si una persona es mayor de
                    edad comparando su edad con el valor requerido.
                  </p>
                </>
              ),
            },
          ],
        },
        {
          title: "3. Estructura múltiple (Segun...Hacer)",
          subsections: [
            {
              title: "Definición y funcionamiento",
              content:
                "Compara una expresión con varias opciones y ejecuta el bloque que corresponde al valor coincidente. La opción De Otro Modo permite definir qué hacer si ninguna coincide.",
            },
            {
              title: "Sintaxis en PSeInt",
              content: (
                <pre>
                  <code>{`Segun opcion Hacer
    1:
        instrucciones_opcion_1
    2:
        instrucciones_opcion_2
    De Otro Modo:
        instrucciones_por_defecto
FinSegun`}</code>
                </pre>
              ),
            },
            {
              title: "Diagrama de flujo y aplicación",
              content: (
                <>
                  <p>
                    El diagrama representa una selección que se ramifica en
                    varios casos y puede incluir una ruta predeterminada.
                  </p>
                  <p>
                    Es útil para menús, por ejemplo, ejecutar una operación
                    distinta según la opción seleccionada por el usuario.
                  </p>
                </>
              ),
            },
          ],
        },
      ]}
    />
  );
}
