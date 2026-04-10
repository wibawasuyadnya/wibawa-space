import Brevo from '@getbrevo/brevo';
import type { NextApiRequest, NextApiResponse } from "next";

const defaultClient = Brevo.ApiClient.instance;
const apiKey = defaultClient.authentications["api-key"];
apiKey.apiKey = process.env.NEXT_PUBLIC_SENDINBLUE_API_KEY;

const apiInstance = new Brevo.TransactionalEmailsApi();

const SendinBlue = async (req: NextApiRequest, res: NextApiResponse) => {
  if (req.method === "POST") {
    const { name, email, message } = req.body;
    try {
      const sendSmtpEmail = new Brevo.SendSmtpEmail();
      sendSmtpEmail.subject = "My {{params.subject}}";
      sendSmtpEmail.sender = { name, email };
      sendSmtpEmail.to = [{
        email: process.env.NEXT_PUBLIC_RECIPIENT_EMAIL,
        name: process.env.NEXT_PUBLIC_RECIPIENT_NAME
      }];
      sendSmtpEmail.params = {
        subject: 'Portfolio Personal Contact',
        name,
        email,
        message
      };
      sendSmtpEmail.htmlContent = `<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Strict//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd"><!-- this is email template for my personal contact mail --><html><head> <meta http-equiv="Content-Type" content="text/html; charset=utf-8"> <meta name="viewport" content="width=device-width, initial-scale=1"></head><body style=" font-size: 15px; line-height: 1.6; font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;"> <div style="border: solid 1px #d3d3d3; position: relative; width: 100%; max-width: 600px; box-sizing: border-box; margin: 40px auto;"> <div style="background-color: #fff; padding: 0px 20px 0px 20px; display: flex; flex-direction: column; justify-content: center; align-items: start;"> <h1 style=" font-weight: bold; font-size: 32px; color: #025cb8;"> {{params.subject}} </h1> </div> <div style="padding: 0px 20px 0px 20px;"> <p style="margin-top: 0; margin-bottom: 25px; color: #3a4f66;">From {{params.name}}, email: {{params.email}} </p> <hr style="margin-bottom: 30px; border-top-style: solid; border-top-color: #E1E1E1; border-width: 1px 0 0;"> </div> <div style="padding: 20px 20px 20px 20px;"> <p style="margin-top: 0; margin-bottom: 25px; color: #3a4f66;">{{params.message}}</p> </div> </div></body></html>`;
      sendSmtpEmail.headers = {
        "X-Mailin-custom": "custom_header_1:custom_value_1|custom_header_2:custom_value_2",
      };

      const response = await apiInstance.sendTransacEmail(sendSmtpEmail);
      console.log("SendinBlue API called successfully. Returned data: " + JSON.stringify(response));

      res.status(200).json({ success: true });
    } catch (error: any) {
      console.error(error);
      res.status(400).json({ success: false, error: error.message });
    }
  } else {
    res.status(405).json({ success: false, error: "Method not allowed" });
  }
};

export default SendinBlue;
