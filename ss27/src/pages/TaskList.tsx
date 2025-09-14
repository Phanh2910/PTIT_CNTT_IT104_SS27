import React from 'react'
import { Link } from 'react-router-dom'

interface IDataTask {
    id: number,
    title: string,
    description: string,
}

const tasks: IDataTask[] = [
    {
        id: 1,
        title: 'Học React Router',
        description: 'LÀàm quen Dynamic Routing vs useNavigate',
    },
    {
        id: 2,
        title: 'Ôn Tập Tailwindcss',
        description: 'Thực Hành Tạo UI cơ bản bằng Tailwindcss',
    },
    {
        id: 3,
        title: 'Hoàn thành BTVN',
        description: 'Đẩy BTVN lên Github và nộp link',
    }
];
export default function TaskList() {
  return (
    <div>
      <h1>Danh Sách Công Việc</h1>
      <div style={{ padding: '25px'}}>
        {
            tasks.map((item, index) => (
                <div key={index}>
                    <h2>{item.title}</h2>
                    <p>{item.description}</p>
                    <Link to={`/task/${item.id}`}>Xem chi tiết</Link>
                </div>
            ))
        }
      </div>
    </div>
  )
}
