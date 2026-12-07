import { useState } from 'react';

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('');

  function update(field, value) {
    setForm({ ...form, [field]: value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.includes('@') || form.message.trim().length < 5) {
      setStatus('error');
      return;
    }

    const mailSubject = encodeURIComponent(
      form.subject.trim() || `[Portfolio] Liên hệ từ ${form.name}`
    );
    const mailBody = encodeURIComponent(
      `Họ tên: ${form.name}\nEmail phản hồi: ${form.email}\n\nNội dung:\n${form.message}`
    );
    window.location.href = `mailto:nguyenvohoangphuc1404@gmail.com?subject=${mailSubject}&body=${mailBody}`;
    setStatus('sent');
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <label>
          Họ và tên
          <input
            type="text"
            placeholder="Nguyễn Văn A"
            value={form.name}
            onChange={(e) => update('name', e.target.value)}
            required
          />
        </label>
        <label>
          Email của bạn
          <input
            type="email"
            placeholder="email@example.com"
            value={form.email}
            onChange={(e) => update('email', e.target.value)}
            required
          />
        </label>
      </div>

      <label>
        Chủ đề
        <input
          type="text"
          placeholder="Trao đổi về dự án IoT / Cơ hội thực tập..."
          value={form.subject}
          onChange={(e) => update('subject', e.target.value)}
        />
      </label>

      <label>
        Lời nhắn
        <textarea
          rows="4"
          placeholder="Nhập nội dung lời nhắn của bạn..."
          value={form.message}
          onChange={(e) => update('message', e.target.value)}
          required
        />
      </label>

      <button type="submit">Gửi lời nhắn qua Email ↗</button>

      {status === 'error' && (
        <p className="text-xs font-semibold text-rose-500">
          Vui lòng điền đầy đủ họ tên, email hợp lệ và lời nhắn tối thiểu 5 ký tự.
        </p>
      )}
      {status === 'sent' && (
        <p className="text-xs font-semibold text-emerald-500">
          Đã mở ứng dụng gửi Email tới nguyenvohoangphuc1404@gmail.com!
        </p>
      )}
    </form>
  );
}