// Get API key from environment variables
const getBrevoApiKey = () => {
  const apiKey = process.env.BREVO_API_KEY;
  if (!apiKey) {
    throw new Error('BREVO_API_KEY is not set in environment variables');
  }
  return apiKey;
};

const BREVO_API_URL = 'https://api.brevo.com/v3/smtp/email';

export const sendEmailViaBrevo = async (emailData) => {
  try {
    const apiKey = getBrevoApiKey();
    
    console.log('📧 Sending email via Brevo API...');
    console.log('📧 From:', emailData.sender.email);
    console.log('📧 To:', emailData.to.map(t => t.email).join(', '));
    console.log('📧 Subject:', emailData.subject);
    console.log('📧 API Key:', 'Set');
    
    const response = await fetch(BREVO_API_URL, {
      method: 'POST',
      headers: {
        'accept': 'application/json',
        'api-key': apiKey,
        'content-type': 'application/json',
      },
      body: JSON.stringify(emailData),
    });

    const responseText = await response.text();
    console.log('📧 Brevo Response Status:', response.status);
    console.log('📧 Brevo Response:', responseText);

    if (!response.ok) {
      let errorData;
      try {
        errorData = JSON.parse(responseText);
      } catch {
        errorData = { message: responseText || 'Unknown error' };
      }
      
      throw new Error(`Brevo API Error: ${response.status} - ${errorData.message || JSON.stringify(errorData)}`);
    }

    const result = JSON.parse(responseText);
    console.log('✅ Email sent successfully via Brevo API!');
    console.log('📧 Message ID:', result.messageId);
    
    return result;
  } catch (error) {
    console.error('❌ Brevo API Error:', error.message);
    console.error('❌ Error Details:', error);
    throw error;
  }
};
