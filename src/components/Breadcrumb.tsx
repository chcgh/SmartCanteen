import React from 'react'
import { Breadcrumb as AntBreadcrumb } from 'antd'
import { useLocation, useNavigate } from 'react-router-dom'
import { 
  HomeOutlined, 
  SettingOutlined, 
  UserOutlined, 
  SafetyOutlined, 
  KeyOutlined 
} from '@ant-design/icons'

// 路由配置映射
const routeConfig: Record<string, { title: string; icon?: React.ReactNode }> = {
  '/': { title: '首页', icon: <HomeOutlined /> },
  '/system': { title: '系统管理', icon: <SettingOutlined /> },
  '/system/users': { title: '用户管理', icon: <UserOutlined /> },
  '/system/roles': { title: '角色管理', icon: <SafetyOutlined /> },
  '/system/permissions': { title: '权限管理', icon: <KeyOutlined /> },
}

const Breadcrumb: React.FC = () => {
  const location = useLocation()
  const navigate = useNavigate()

  // 生成面包屑路径
  const generateBreadcrumbItems = () => {
    const pathSnippets = location.pathname.split('/').filter(i => i)
    
    // 如果是根路径，只显示首页
    if (pathSnippets.length === 0) {
      return [
        {
          title: (
            <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              {routeConfig['/'].icon}
              {routeConfig['/'].title}
            </span>
          ),
        },
      ]
    }

    const breadcrumbItems = [
      {
        title: (
          <span 
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: 4, 
              cursor: 'pointer',
              color: '#1890ff'
            }}
            onClick={() => navigate('/')}
          >
            {routeConfig['/'].icon}
            {routeConfig['/'].title}
          </span>
        ),
      },
    ]

    // 构建路径
    let currentPath = ''
    pathSnippets.forEach((snippet, index) => {
      currentPath += `/${snippet}`
      const config = routeConfig[currentPath]
      
      if (config) {
        const isLast = index === pathSnippets.length - 1
        
        breadcrumbItems.push({
          title: (
            <span 
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: 4,
                cursor: isLast ? 'default' : 'pointer',
                color: isLast ? '#262626' : '#1890ff'
              }}
              onClick={() => !isLast && navigate(currentPath)}
            >
              {config.icon}
              {config.title}
            </span>
          ),
        })
      }
    })

    return breadcrumbItems
  }

  return (
    <div style={{
      borderBottom: '1px solid #f0f0f0',
      marginBottom: '16px',
      paddingBottom: '12px'
    }}>
      <AntBreadcrumb
        items={generateBreadcrumbItems()}
        style={{ fontSize: '14px' }}
      />
    </div>
  )
}

export default Breadcrumb