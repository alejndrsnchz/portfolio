import StudySection from "@/components/StudySection/StudySection";

export default function RepetitiveStructs() {
  return (
    <StudySection
      id="estructuras-repetitivas"
      title="Estructuras repetitivas"
      topics={[
        {
          title: "1. Mientras",
          subsections: [
            {
              title: "Funcionamiento",
              content:
                "Evalúa la condición antes de cada repetición. Si es verdadera, ejecuta el bloque; si es falsa desde el inicio, el bloque puede no ejecutarse.",
            },
            {
              title: "Sintaxis en PSeInt",
              content: (
                <pre>
                  <code>{`Mientras condicion Hacer
    instrucciones
FinMientras`}</code>
                </pre>
              ),
            },
            {
              title: "Error frecuente",
              content:
                "Asegúrate de modificar dentro del ciclo los datos que determinan la condición; de lo contrario, podría repetirse indefinidamente.",
            },
          ],
        },
        {
          title: "2. Hacer-Mientras",
          subsections: [
            {
              title: "Funcionamiento",
              content:
                "Primero ejecuta el bloque y después evalúa la condición. Por eso el bloque se ejecuta al menos una vez y vuelve a repetirse mientras la condición sea verdadera.",
            },
            {
              title: "Representación en PSeInt",
              content: (
                <>
                  <p>
                    La forma Repetir...Hasta Que termina cuando la condición
                    indicada se vuelve verdadera. Para expresar una repetición
                    mientras otra condición sea verdadera, se usa su negación:
                  </p>
                  <pre>
                    <code>{`Repetir
    instrucciones
Hasta Que No condicion`}</code>
                  </pre>
                </>
              ),
            },
          ],
        },
        {
          title: "3. Repetir...Hasta Que",
          subsections: [
            {
              title: "Funcionamiento y sintaxis en PSeInt",
              content: (
                <>
                  <p>
                    Ejecuta el bloque antes de comprobar la condición de salida;
                    por lo tanto, siempre se ejecuta al menos una vez. Se repite
                    hasta que la condición sea verdadera.
                  </p>
                  <pre>
                    <code>{`Repetir
    instrucciones
Hasta Que condicion_de_salida`}</code>
                  </pre>
                </>
              ),
            },
            {
              title: "Error frecuente",
              content:
                "Comprueba si la condición representa cuándo se debe detener el ciclo. Invertirla por error puede hacer que el ciclo termine demasiado pronto o no termine.",
            },
          ],
        },
        {
          title: "4. Desde...Hasta (Para)",
          subsections: [
            {
              title: "Funcionamiento",
              content:
                "Repite un bloque usando un contador que avanza desde un valor inicial hasta uno final. Es conveniente cuando se conoce de antemano cuántas repeticiones se necesitan.",
            },
            {
              title: "Sintaxis en PSeInt",
              content: (
                <pre>
                  <code>{`Para contador <- inicio Hasta fin Con Paso paso Hacer
    instrucciones
FinPara`}</code>
                </pre>
              ),
            },
          ],
        },
        {
          title: "5. Diferencias entre los ciclos",
          subsections: [
            {
              title: "¿Cuál conviene usar?",
              content: (
                <ul>
                  <li>
                    Mientras comprueba primero la condición y puede ejecutar
                    cero veces.
                  </li>
                  <li>
                    Repetir...Hasta Que comprueba después y ejecuta al menos
                    una vez; termina cuando su condición es verdadera.
                  </li>
                  <li>
                    Para se adapta a recorridos controlados por un contador con
                    inicio, límite y paso definidos.
                  </li>
                </ul>
              ),
            },
          ],
        },
      ]}
    />
  );
}
