# PekAI-CEAR — Español para trabajar

Tutor de español por voz para personas refugiadas francófonas, de A2 a B1 hablado, enfocado a pasar una entrevista de trabajo en hostelería (restaurante, bar u hotel). Hecho por **Pekapro** a partir de PekAI, para el reto de [Common Seeds](https://common-seeds.theagilemonkeys.com/library/spanish-for-better-work) con [CEAR](https://www.cear.es/).

**Demo en vivo:** https://pekai-cear.vercel.app

## Qué hace

- **Sin registro y sin clave**: abre la web en el móvil y a practicar. No pide datos personales ni situación administrativa, y no guarda nada en servidor.
- **Voz del navegador**: el tutor habla con `speechSynthesis` — explicación en francés sencillo y pregunta de entrevista en español — y escucha con `SpeechRecognition` si el navegador lo soporta. Si no, se responde escribiendo o tocando frases modelo.
- **Entrevista guiada de 8 preguntas**, una a una: presentación, experiencia, qué sabes hacer, disponibilidad y turnos, equipo y clientes, higiene alimentaria, cuándo empezar y preguntar por contrato y horario.
- **Frases modelo y vocabulario del oficio** con traducción al francés (comanda, turno, contrato, nómina…), y cierre con las tres frases clave para la entrevista real.
- **Gratis de operar**: sin APIs de pago en el modo guiado; funciona en móviles modestos.

El resto de escenarios de PekAI siguen disponibles y usan la sesión en vivo con IA si el despliegue tiene clave configurada; el escenario CEAR no la necesita.

## Desarrollo

```bash
npm ci
npm run dev
```

Verificación: `npm run typecheck`, `npm run lint`, `npm run build`.

## Licencia

Licencia dual, como PekAI:

- **AGPL-3.0** ([LICENSE](LICENSE)) para uso libre: si lo usas o modificas y lo ofreces a otros por red, debes publicar tu código bajo la AGPL-3.0.
- **Licencia comercial** de Pekapro para usarlo sin las obligaciones de la AGPL. Más información en [COMMERCIAL-LICENSE.md](COMMERCIAL-LICENSE.md).

© 2026 Pekapro
