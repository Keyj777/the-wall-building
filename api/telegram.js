export default async function handler(req, res) {
  // Разрешаем только POST-запросы
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const { name, phone, type, message } = req.body;
  
  // Получаем ключи из переменных окружения (безопасное хранение на сервере)
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    console.error('Missing TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID');
    return res.status(500).json({ error: 'Server configuration error' });
  }

  // Формируем текст сообщения
  const text = `
Новая заявка с сайта The Wall Building 🏢

👤 Имя: ${name || 'Не указано'}
📞 Телефон: ${phone || 'Не указано'}
🎯 Тип проекта: ${type || 'Не указано'}
💬 Сообщение:
${message || 'Нет сообщения'}
`.trim();

  try {
    // Отправляем запрос к Telegram API
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: chatId,
        text: text,
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error('Telegram API Error:', errorData);
      throw new Error(`Telegram API Error: ${response.status}`);
    }

    // Возвращаем успешный ответ
    return res.status(200).json({ success: true, message: 'Sent successfully' });
  } catch (error) {
    console.error('Error sending to Telegram:', error);
    return res.status(500).json({ error: 'Failed to send message to Telegram' });
  }
}
