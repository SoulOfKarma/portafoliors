import React, { useRef, useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import contactImg from "../assets/icons/contact.png";
import emailjs from "@emailjs/browser";

function Contact() {
  const form = useRef();
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState(null); // { success: boolean, message: string }

  const sendEmail = (e) => {
    e.preventDefault();
    setSending(true);
    setStatus(null);

    const data = Object.fromEntries(new FormData(form.current));
    const fullName = `${data.user_name} ${data.last_name}`.trim();
    const params = {
      ...data,
      // Alias usados por el template de EmailJS (Subject, From Name, Reply To)
      name: fullName,
      email: data.user_email,
      title: `Mensaje de ${fullName} desde el portafolio`,
    };

    emailjs
      .send(
        "service_kcxkwni",
        "template_oek90ep",
        params,
        "hOmUw7dK3i188TvFU"
      )
      .then(
        () => {
          setStatus({
            success: true,
            message: "¡Mensaje enviado! Te responderé lo antes posible.",
          });
          form.current.reset();
        },
        (error) => {
          console.error(error);
          setStatus({
            success: false,
            message:
              "No se pudo enviar el mensaje. Intenta nuevamente o escríbeme por LinkedIn.",
          });
        }
      )
      .finally(() => setSending(false));
  };

  return (
    <section className="contact" id="connect">
      <Container>
        <Row className="align-items-center">
          <Col md={6}>
            <img src={contactImg} alt="Contacto" />
          </Col>
          <Col md={6}>
            <h2>Ponte en contacto</h2>
            <form ref={form} onSubmit={sendEmail}>
              <Row>
                <Col sm={6} className="px-1">
                  <input
                    type="text"
                    name="user_name"
                    placeholder="Nombre"
                    required
                  />
                </Col>
                <Col sm={6} className="px-1">
                  <input type="text" name="last_name" placeholder="Apellido" />
                </Col>
                <Col sm={6} className="px-1">
                  <input
                    type="email"
                    name="user_email"
                    placeholder="Correo"
                    required
                  />
                </Col>
                <Col sm={6} className="px-1">
                  <input type="tel" name="phone" placeholder="Nro. Teléfono" />
                </Col>
                <Col sm={12} className="px-1">
                  <textarea
                    rows="6"
                    name="message"
                    placeholder="Mensaje"
                    required
                  ></textarea>
                  <button type="submit" disabled={sending}>
                    <span>{sending ? "Enviando..." : "Enviar"}</span>
                  </button>
                </Col>
                {status && (
                  <Col sm={12} className="px-1">
                    <p
                      className={
                        status.success ? "form-status success" : "form-status danger"
                      }
                    >
                      {status.message}
                    </p>
                  </Col>
                )}
              </Row>
            </form>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Contact;
