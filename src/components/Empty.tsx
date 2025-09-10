import React from 'react'
import { Empty as AntEmpty } from 'antd'
import { InboxOutlined } from '@ant-design/icons'

interface EmptyProps {
  description?: string
  image?: React.ReactNode
  children?: React.ReactNode
}

const Empty: React.FC<EmptyProps> = ({ 
  description = '暂无数据', 
  image,
  children 
}) => {
  return (
    <AntEmpty
      image={image || <InboxOutlined style={{ fontSize: 64, color: '#d9d9d9' }} />}
      description={description}
      style={{
        padding: '40px 0',
        color: '#8c8c8c'
      }}
    >
      {children}
    </AntEmpty>
  )
}

export default Empty