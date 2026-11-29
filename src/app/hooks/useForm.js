import { useState } from "react";
import { helpHttp } from "../helpers/helpHttp";
import { validateInputWhitName } from "../shared/validators/ValidationsForm";

export const useForm = (initialForm, validateForm) => {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitError, setSubmitError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState(null);

  const updateFieldError = (nextForm, name) => {
    const fieldError = validateInputWhitName(nextForm, name);
    setErrors((prevErrors) => {
      if (fieldError) {
        return { ...prevErrors, [name]: fieldError };
      }
      const { [name]: _removed, ...rest } = prevErrors;
      return rest;
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const nextForm = { ...form, [name]: value };
    setForm((prev) => ({ ...prev, [name]: value }));

    if (touched[name] || errors[name]) {
      updateFieldError(nextForm, name);
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    const nextForm = { ...form, [name]: value };
    setForm((prev) => ({ ...prev, [name]: value }));
    setTouched((prev) => ({ ...prev, [name]: true }));
    updateFieldError(nextForm, name);
  };

  const resetForm = () => {
    setForm(initialForm);
    setErrors({});
    setTouched({});
    setSubmitError(null);
    setLoading(false);
    setResponse(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (loading) return;

    setTouched({
      nombre: true,
      email: true,
      mensaje: true,
    });

    const validationErrors = validateForm(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setSubmitError(null);
      setLoading(true);
      helpHttp()
        .post(
          "https://formsubmit.co/ajax/genaro.choquehuanca.palli@gmail.com",
          {
            body: form,
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
          }
        )
        .then((res) => {
          setLoading(false);
          if (
            !res ||
            res.err ||
            res.success === "false" ||
            res.success === false
          ) {
            setSubmitError(
              res?.message ||
                res?.statusText ||
                "No se pudo enviar el mensaje. Inténtalo nuevamente."
            );
            return;
          }
          setResponse(true);
        })
        .catch(() => {
          setLoading(false);
          setSubmitError(
            "Ocurrió un error al enviar el mensaje. Inténtalo nuevamente."
          );
        });
    }
  };

  return {
    form,
    errors,
    touched,
    submitError,
    loading,
    response,
    handleChange,
    handleBlur,
    handleSubmit,
    resetForm,
  };
};
