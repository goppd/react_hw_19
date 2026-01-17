import './App.css'
import { Form, Input, Button, Card, Typography } from 'antd'
import { useState } from 'react'

const { Title, Text } = Typography

function App() {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [submitted, setSubmitted] = useState(null)

  const handleSubmit = () => {
    setSubmitted({ name, description })
  }
  return (
    <div style={{ maxWidth: 600, margin: '40px auto' }}>
      <Title level={3}>Форма с использованием Ant Design</Title>

      <Form layout="vertical" onFinish={handleSubmit}>
        <Form.Item label="Имя">
          <Input
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </Form.Item>

        <Form.Item label="Описание">
          <Input
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit">
            Отправить
          </Button>
        </Form.Item>
      </Form>

      {submitted && (
        <Card title="Отправленные данные:" style={{ marginTop: 20 }}>
          <Text strong>Имя:</Text> {submitted.name}
          <br />
          <Text strong>Описание:</Text> {submitted.description}
        </Card>
      )}
    </div>
  )
}

export default App
