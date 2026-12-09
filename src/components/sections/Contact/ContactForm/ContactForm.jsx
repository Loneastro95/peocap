import { useRef, useState } from "react";
import Card from "../../../ui/Card/Card";
import Input from "../../../ui/Input/Input";
import Textarea from "../../../ui/Textarea/Textarea";
import Button from "../../../ui/Button/Button";
import "../../../../styles/sections/contact/contact-form.css";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const FIELDS = ["first-name", "last-name", "email", "message"];

function validate(values) {
  const errors = {};

  if (!values["first-name"].trim()) errors["first-name"] = "First name is required.";
  if (!values["last-name"].trim()) errors["last-name"] = "Last name is required.";

  if (!values.email.trim()) {
    errors.email = "Email is required.";
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  if (!values.message.trim()) errors.message = "Message is required.";

  return errors;
}

function ContactForm() {
  const [values, setValues] = useState({
    "first-name": "",
    "last-name": "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const fieldRefs = useRef({});

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);

    const firstInvalidField = FIELDS.find((field) => nextErrors[field]);
    if (firstInvalidField) {
      fieldRefs.current[firstInvalidField]?.focus();
      setSubmitted(false);
      return;
    }

    setSubmitted(true);
    event.target.submit();
  }

  return (
    <Card
      as="form"
      className="contact-form-card"
      action="mailto:admin@peocap.co.za"
      method="get"
      encType="text/plain"
      noValidate
      onSubmit={handleSubmit}
    >
      <div className="form-grid">
        <div className="form-row">
          <Input
            id="first-name"
            label="First name"
            autoComplete="given-name"
            required
            value={values["first-name"]}
            onChange={handleChange}
            error={errors["first-name"]}
            ref={(el) => {
              fieldRefs.current["first-name"] = el;
            }}
          />
          <Input
            id="last-name"
            label="Last name"
            autoComplete="family-name"
            required
            value={values["last-name"]}
            onChange={handleChange}
            error={errors["last-name"]}
            ref={(el) => {
              fieldRefs.current["last-name"] = el;
            }}
          />
        </div>
        <div className="form-row">
          <Input
            id="email"
            label="Email"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={handleChange}
            error={errors.email}
            ref={(el) => {
              fieldRefs.current.email = el;
            }}
          />
          <Input
            id="phone"
            label="Phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={handleChange}
          />
        </div>
        <Textarea
          id="message"
          label="Message"
          placeholder="Leave us a message..."
          required
          value={values.message}
          onChange={handleChange}
          error={errors.message}
          ref={(el) => {
            fieldRefs.current.message = el;
          }}
        />
        <div className={`form-status ${submitted ? "is-visible" : ""}`} role="status">
          Opening your email app with this message addressed to admin@peocap.co.za &mdash; please
          hit send there to complete your enquiry.
        </div>
        <div>
          <Button variant="primary" type="submit">
            Submit
          </Button>
          <p className="form-note">
            Submitting opens your email app with this message pre-addressed to
            admin@peocap.co.za &mdash; this form isn&rsquo;t wired to a backend, so nothing is
            sent until you press send there.
          </p>
        </div>
      </div>
    </Card>
  );
}

export default ContactForm;
