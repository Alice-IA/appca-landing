"use client";

import { useLocale } from "@/components/locale-provider";

export function TermsContent() {
  const { locale } = useLocale();

  return (
    <article className="mx-auto w-full max-w-[720px] px-5 py-12 text-[#17171d] sm:px-8 sm:py-16">
      {locale === "en" && (
        <aside
          role="note"
          className="mb-8 rounded-xl border border-[#c84b28]/25 bg-[#fef2ed] px-4 py-3 text-[13.5px] leading-relaxed text-[#9a3412]"
        >
          This legal document is currently available in Spanish only.
        </aside>
      )}

      <header className="border-b border-[#18181f]/10 pb-6">
        <h1 className="text-[30px] font-semibold leading-[1.15] tracking-[-0.025em] text-[#17171d] sm:text-[36px]">
          Términos y Condiciones de Appca
        </h1>
        <p className="mt-3 text-[14.5px] leading-relaxed text-[#17171d]/75">
          <strong className="font-semibold text-[#17171d]">
            Última actualización:
          </strong>{" "}
          28 de diciembre de 2026
        </p>
      </header>

      <div className="mt-8 space-y-8 text-[15.5px] leading-[1.7] text-[#17171d]/85">
        <p>
          Appca es el nombre comercial bajo el que{" "}
          <strong className="font-semibold text-[#c84b28]">
            Vigilancia Satelital y Monitoreo Integral de México, S.A. de C.V.
            (WeWatch)
          </strong>
          , con domicilio en{" "}
          <strong className="font-semibold text-[#c84b28]">
            Prolongación Yucatán 111-C, colonia Francisco J. Mujica, C.P. 60050,
            Uruapan, Michoacán, México
          </strong>
          , ofrece los servicios descritos en esta página. En estos términos,
          «Appca» se refiere al prestador del servicio y «el Comercio» a la
          persona o empresa que crea una cuenta o contrata un plan para su
          negocio.
        </p>

        <section className="space-y-3">
          <h2 className="text-[20px] font-semibold leading-[1.25] tracking-[-0.015em] text-[#17171d]">
            Sobre el servicio
          </h2>
          <p>
            Appca es una plataforma de software por suscripción para comercios.
            Con <strong className="font-semibold text-[#c84b28]">Appca Loyalty</strong>,
            el Comercio puede crear y administrar programas de lealtad, emitir
            tarjetas digitales, registrar puntos, sellos o recompensas, y dar
            acceso a su equipo para operar el programa.
          </p>
          <p>
            Las funciones, sucursales, usuarios y demás límites dependen del
            plan elegido y se informan antes de contratar. Appca podrá ofrecer
            otros productos por separado. Contratar Appca Loyalty no da acceso
            automático a esos productos.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-[20px] font-semibold leading-[1.25] tracking-[-0.015em] text-[#17171d]">
            Cuenta y acceso del equipo
          </h2>
          <p>
            Quien abra una cuenta a nombre de un negocio debe tener autorización
            para representarlo y proporcionar información correcta y actualizada.
            El Comercio administra los permisos de su equipo, protege sus
            credenciales y retira el acceso a quienes ya no deban usar la
            plataforma. Si detecta un acceso no autorizado, debe avisar a Appca
            tan pronto como sea posible.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-[20px] font-semibold leading-[1.25] tracking-[-0.015em] text-[#17171d]">
            Programas de lealtad y recompensas
          </h2>
          <p>
            Cada Comercio define cómo se acumulan puntos o sellos, qué
            recompensas ofrece, cuándo vencen y cómo se canjean. El Comercio
            debe comunicar esas condiciones a sus clientes antes de que se
            inscriban y atender aclaraciones relacionadas con sus compras,
            promociones o recompensas.
          </p>
          <p>
            Appca proporciona el software para operar el programa. Inscribirse
            en el programa de un Comercio no equivale a contratar una
            suscripción con Appca. Los puntos, sellos y saldos promocionales no
            son depósitos ni fondos custodiados por Appca.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-[20px] font-semibold leading-[1.25] tracking-[-0.015em] text-[#17171d]">
            Suscripciones, precios y renovaciones
          </h2>
          <p>
            Antes de contratar se mostrará el plan, la periodicidad del cobro,
            la moneda y el importe total a pagar, incluidos los impuestos
            aplicables. Si el Comercio elige y autoriza la renovación
            automática, el cobro se realizará al inicio de cada periodo hasta
            que cancele la suscripción. Si se ofrece una prueba gratuita o un
            precio promocional, Appca informará su duración y las condiciones
            del cobro posterior antes de que el Comercio acepte.
          </p>
          <p>
            <strong className="font-semibold text-[#c84b28]">
              Los precios pueden variar.
            </strong>{" "}
            Un cambio de precio no modifica retroactivamente un periodo ya
            pagado. Si el cambio afecta a una suscripción vigente, Appca avisará
            antes de la renovación e indicará el nuevo importe, cuándo aplicará
            y cómo cancelar antes del siguiente cobro. Cuando la ley exija una
            nueva autorización, Appca la solicitará antes de cobrar el importe
            actualizado.
          </p>
          <p>
            Si el Comercio solicita un cambio de plan, Appca le mostrará cuándo
            entra en vigor y si genera algún cargo, crédito o ajuste antes de
            confirmar.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-[20px] font-semibold leading-[1.25] tracking-[-0.015em] text-[#17171d]">
            Pagos y facturación
          </h2>
          <p>
            Appca utiliza <strong className="font-semibold text-[#c84b28]">Stripe</strong>{" "}
            como pasarela de pago. Los métodos disponibles se muestran al
            contratar. Los datos completos de la tarjeta se introducen en el
            formulario de pago de Stripe; Appca recibe la información necesaria
            para administrar la suscripción, como el estado del pago y sus
            referencias.
          </p>
          <p>
            Si un cobro no se puede procesar, Appca podrá solicitar que se
            actualice el método de pago y, previo aviso, suspender el acceso a
            las funciones de pago conforme a las condiciones del plan. Para
            solicitar una factura o aclarar un cargo, escribe a{" "}
            <a
              href="mailto:soporte@appca.app"
              className="font-medium text-[#c84b28] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d94f26]/40 focus-visible:rounded-[3px]"
            >
              soporte@appca.app
            </a>
            .
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-[20px] font-semibold leading-[1.25] tracking-[-0.015em] text-[#17171d]">
            Cancelaciones y reembolsos
          </h2>
          <p>
            El Comercio puede cancelar la renovación sin tener que justificar su
            decisión, desde{" "}
            <strong className="font-semibold text-[#c84b28]">
              Facturación → Métodos de pago y facturas → Portal de Stripe →
              Cancelar suscripción
            </strong>
            . Si no puede acceder a su cuenta, puede solicitar ayuda en{" "}
            <a
              href="mailto:soporte@appca.app"
              className="font-medium text-[#c84b28] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d94f26]/40 focus-visible:rounded-[3px]"
            >
              soporte@appca.app
            </a>
            .
          </p>
          <p>
            La cancelación detiene los cobros futuros y, por regla general,
            permite usar el plan hasta el final del periodo ya pagado. Cancelar
            no genera por sí solo un reembolso proporcional. Esto no limita los
            derechos que correspondan por ley ni impide aclarar cargos
            incorrectos, duplicados o realizados después de una cancelación
            efectiva.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-[20px] font-semibold leading-[1.25] tracking-[-0.015em] text-[#17171d]">
            Datos personales y contenido del Comercio
          </h2>
          <p>
            El Comercio conserva los derechos sobre el contenido que carga en
            Appca. Al cargarlo, autoriza a Appca a usarlo únicamente en la
            medida necesaria para prestar el servicio, por ejemplo, para mostrar
            su marca en una tarjeta o en una página de inscripción.
          </p>
          <p>
            Si un Comercio registra datos personales de sus clientes, debe
            contar con una base legal para hacerlo y proporcionar los avisos de
            privacidad que correspondan. Las responsabilidades sobre los datos
            que Appca trate por cuenta del Comercio se determinan según el
            tratamiento, la legislación aplicable y los acuerdos
            correspondientes. El tratamiento de datos que Appca realice para
            administrar cuentas, facturación o soporte se explica en el Aviso de
            Privacidad de Appca.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-[20px] font-semibold leading-[1.25] tracking-[-0.015em] text-[#17171d]">
            Uso permitido y disponibilidad
          </h2>
          <p>
            El servicio no puede utilizarse para cometer fraude, manipular
            saldos sin autorización, suplantar a terceros, enviar comunicaciones
            no autorizadas ni acceder a cuentas o datos ajenos. Appca podrá
            limitar o suspender una cuenta ante un incumplimiento relevante o un
            riesgo de seguridad. Cuando sea posible, informará el motivo y la
            forma de resolverlo.
          </p>
          <p>
            La plataforma puede tener interrupciones por mantenimiento, fallos
            técnicos o incidencias de servicios externos. Apple Wallet, Google
            Wallet y los pagos con Stripe también dependen de la disponibilidad,
            compatibilidad y condiciones de esos proveedores. Esto no limita las
            obligaciones de Appca conforme a la legislación aplicable.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-[20px] font-semibold leading-[1.25] tracking-[-0.015em] text-[#17171d]">
            Cambios a estos términos y contacto
          </h2>
          <p>
            La versión vigente se publicará en{" "}
            <span className="font-medium text-[#17171d]">
              appca.app/terminos
            </span>
            . Si hay cambios relevantes para una suscripción en curso, Appca los
            comunicará por correo o dentro de la plataforma antes de que entren
            en vigor. Los cambios de precio seguirán lo indicado en la sección
            de suscripciones.
          </p>
          <p>
            Estos términos se rigen por la legislación aplicable en México.
            Ninguna disposición limita los derechos que correspondan al Comercio
            ni su posibilidad de acudir ante la autoridad competente. Para
            dudas, soporte o aclaraciones, escribe a{" "}
            <a
              href="mailto:soporte@appca.app"
              className="font-medium text-[#c84b28] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d94f26]/40 focus-visible:rounded-[3px]"
            >
              soporte@appca.app
            </a>
            .
          </p>
        </section>
      </div>
    </article>
  );
}
