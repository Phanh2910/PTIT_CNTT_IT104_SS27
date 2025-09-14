import React from 'react'
import { useParams } from 'react-router-dom';
import { Link } from 'react-router-dom';

interface IDataTask {
    id: number,
    title: string,
    description: string,
}

const tasks: IDataTask[] = [
    {
        id: 1,
        title: 'Học React Router',
        description: 'Làm quen Dynamic Routing vs useNavigate',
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

export default function TaskDetail() {
    const params = useParams();
    console.log(params);
    const task = tasks.find((item) => item.id === Number(params.id));
    if (!task) {
        return <div>Task not found</div>;
    }
  return (
    <div>
        <h1>{task.title}</h1>
        <div>{task.description}</div>
        <Link to='/task'>Quay lại</Link>
    </div>
  )
}
