import React, { useState } from 'react'
import { Form, Input, Button, Card, Checkbox, message, Space, Divider } from 'antd'
import { UserOutlined, LockOutlined, LoginOutlined } from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import { delay } from '../lib/utils'

interface LoginForm {
  username: string
  password: string
  remember: boolean
}

const Login: React.FC = () => {
  const [loading, setLoading] = useState(false)
  const [form] = Form.useForm()
  const navigate = useNavigate()

  const handleLogin = async (values: LoginForm) => {
    setLoading(true)
    
    try {
      // 模拟登录请求
      await delay(1000)
      
      // 验证测试账号
      if (values.username === 'admin' && values.password === '123456') {
        message.success('登录成功！')
        // 保存登录状态
        localStorage.setItem('isLoggedIn', 'true')
        localStorage.setItem('username', values.username)
        // 跳转到首页
        navigate('/')
      } else {
        message.error('用户名或密码错误！')
      }
    } catch (error) {
      message.error('登录失败，请重试！')
    } finally {
      setLoading(false)
    }
  }

  const fillTestAccount = () => {
    form.setFieldsValue({
      username: 'admin',
      password: '123456',
      remember: true
    })
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      <Card
        style={{
          width: 400,
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
          borderRadius: '12px'
        }}
        styles={{ body: { padding: '40px' } }}
      >
        {/* 标题区域 */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{
            width: 64,
            height: 64,
            background: 'linear-gradient(135deg, #1890ff, #36cfc9)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 16px',
            fontSize: 24,
            color: '#fff'
          }}>
            <LoginOutlined />
          </div>
          <h1 style={{ 
            fontSize: 24, 
            fontWeight: 500, 
            margin: 0, 
            color: '#262626' 
          }}>
            智慧食堂管理系统
          </h1>
          <p style={{ 
            fontSize: 14, 
            color: '#8c8c8c', 
            margin: '8px 0 0 0' 
          }}>
            欢迎登录管理后台
          </p>
        </div>

        {/* 登录表单 */}
        <Form
          form={form}
          name="login"
          onFinish={handleLogin}
          autoComplete="off"
          size="large"
        >
          <Form.Item
            name="username"
            rules={[
              { required: true, message: '请输入用户名！' },
              { min: 2, message: '用户名至少2个字符！' },
              { max: 20, message: '用户名最多20个字符！' }
            ]}
          >
            <Input 
              prefix={<UserOutlined style={{ color: '#8c8c8c' }} />} 
              placeholder="用户名" 
            />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[
              { required: true, message: '请输入密码！' },
              { min: 6, message: '密码至少6个字符！' },
              { max: 20, message: '密码最多20个字符！' }
            ]}
          >
            <Input.Password 
              prefix={<LockOutlined style={{ color: '#8c8c8c' }} />} 
              placeholder="密码" 
            />
          </Form.Item>

          <Form.Item name="remember" valuePropName="checked">
            <Checkbox>记住密码</Checkbox>
          </Form.Item>

          <Form.Item>
            <Button 
              type="primary" 
              htmlType="submit" 
              loading={loading}
              block
              style={{ height: 44 }}
            >
              {loading ? '登录中...' : '登录'}
            </Button>
          </Form.Item>
        </Form>

        <Divider style={{ margin: '24px 0' }}>测试账号</Divider>

        {/* 测试账号信息 */}
        <div style={{
          background: '#f6f8fa',
          padding: '16px',
          borderRadius: '8px',
          fontSize: '13px',
          color: '#586069'
        }}>
          <div style={{ marginBottom: 8, fontWeight: 500 }}>测试账号信息：</div>
          <div>用户名：admin</div>
          <div>密码：123456</div>
          <Button 
            type="link" 
            size="small" 
            onClick={fillTestAccount}
            style={{ padding: 0, height: 'auto', marginTop: 8 }}
          >
            点击填充测试账号
          </Button>
        </div>

        {/* 底部信息 */}
        <div style={{ 
          textAlign: 'center', 
          marginTop: 24, 
          fontSize: 12, 
          color: '#8c8c8c' 
        }}>
          © 2024 智慧食堂管理系统. All rights reserved.
        </div>
      </Card>
    </div>
  )
}

export default Login