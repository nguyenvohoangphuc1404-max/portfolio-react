import { useState } from 'react';

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function update(e) {
    const { name, value } = e.target;
    setForm((old) => ({ ...old, [name]: value }));
    setSubmitted(false);
  }

  function submit(e) {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = 'Chưa nhập họ tên';
    if (!form.email.includes('@')) next.email = 'Email chưa hợp lệ';
    if (form.message.trim().length < 10) next.message = 'Nội dung cần ít nhất 10 ký tự';
    setErrors(next);

    if (Object.keys(next).length === 0) {
      setSubmitted(true);
      setForm({ name: '', email: '', message: '' });
    }
  }

  return (
    <form className="contact-form" onSubmit={submit} noValidate>
      <div className="field">
        <label htmlFor="name">Họ và tên</label>
        <input
          id="name"
          name="name"
          type="text"
          value={form.name}
          onChange={update}
          placeholder="Nhập họ tên của bạn"
        />
        {errors.name && <span className="error">{errors.name}</span>}
      </div>

      <div className="field">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          value={form.email}
          onChange={update}
          placeholder="email@example.com"
        />
        {errors.email && <span className="error">{errors.email}</span>}
      </div>

      <div className="field">
        <label htmlFor="message">Lời nhắn</label>
        <textarea
          id="message"
          name="message"
          rows="4"
          value={form.message}
          onChange={update}
          placeholder="Nhập nội dung liên hệ (tối thiểu 10 ký tự)..."
        />
        {errors.message && <span className="error">{errors.message}</span>}
      </div>

      <button type="submit">Gửi liên hệ</button>
      {submitted && <p className="success">Đã gửi thông tin liên hệ thành công!</p>}
    </form>
  );
}