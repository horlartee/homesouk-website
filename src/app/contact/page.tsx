"use client";
import Partners from "@/components/partners/Partners";
import AppLayout from "@/layout/AppLayout";
import { Form } from "antd";
import { Icon } from "@iconify/react";

const Contact = () => {
  const [form] = Form.useForm();

  const handleSubmit = (values: any) => {
    console.log(values);
    form.resetFields();
  };

  return (
    <AppLayout>
      <div className="App__contact App__container">
        <div className="App__contact--body">
          <div className="App__contact-body-left">
            <div className="App__contact-body-left-header">
              <h1>Contact Information</h1>
              <p>Say something to start a live chat!</p>
            </div>
            <div className="App__contact-body-left-body">
              <h2>
                <Icon icon="eva:phone-call-fill" width={24} /> +234 80493456
              </h2>
              <h2>
                <Icon icon="ic:sharp-email" width={24} /> HomeSouk@gmail.com
              </h2>
              <h2>
                <Icon icon="mdi:location" width={24} /> 132 Idumota lagos
                States, Nigeria
              </h2>
            </div>
          </div>
          <div className="App__contact-body-right">
            <div className="App__contact-body-header">
              <h1>Contact Us</h1>
              <p>Any question or remarks? Just write us a message!</p>
            </div>
            <div className="App__contact-form">
              <Form
                form={form}
                requiredMark={false}
                layout="vertical"
                onFinish={handleSubmit}
              >
                <div className="App__form-group-top">
                  <Form.Item
                    label={<label>First Name</label>}
                    labelCol={{ span: 24 }}
                    name="firstName"
                    rules={[
                      {
                        required: true,
                        message: "Please enter your first name",
                      },
                    ]}
                  >
                    <input />
                  </Form.Item>
                  <Form.Item
                    label={<label>Last Name</label>}
                    labelCol={{ span: 24 }}
                    name="lastname"
                    rules={[
                      {
                        required: true,
                        message: "Please enter your last name",
                      },
                    ]}
                  >
                    <input />
                  </Form.Item>
                  <Form.Item
                    label={<label>Email</label>}
                    labelCol={{ span: 24 }}
                    name="email"
                    rules={[
                      {
                        required: true,
                        message: "Please enter your email address",
                      },
                      {
                        type: "email",
                        message: "Please enter a valid email address",
                      },
                    ]}
                  >
                    <input />
                  </Form.Item>
                  <Form.Item
                    label={<label>Phone Number</label>}
                    labelCol={{ span: 24 }}
                    name="phone"
                    rules={[
                      {
                        required: true,
                        message: "Please enter your phone number",
                      },
                      {
                        pattern: new RegExp(/^[0-9\b]+$/),
                        message: "Please enter a valid phone number",
                      },
                    ]}
                  >
                    <input />
                  </Form.Item>
                </div>
                <div className="App__form-group-message">
                  <Form.Item
                    label={<label>Message</label>}
                    labelCol={{ span: 24 }}
                    name="message"
                    rules={[
                      {
                        required: true,
                        message: "Please enter your message",
                      },
                    ]}
                  >
                    <textarea placeholder="Write your message" />
                  </Form.Item>
                </div>
                <div className="App__form-message">
                  <Form.Item>
                    <button type="submit">Send Message</button>
                  </Form.Item>
                </div>
              </Form>
            </div>
          </div>
        </div>
        <div className="App__contact--footer mt-10">
          <Partners />
        </div>
      </div>
    </AppLayout>
  );
};

export default Contact;
