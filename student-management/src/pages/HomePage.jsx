import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import studentApi from '../api/student.api';

function HomePage() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [stuClass, setStuClass] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    studentApi.getAll()
      .then(response => setStudents(response.data))
      .catch(error => console.error("Lỗi khi fetch danh sách:", error));
  }, []);

  const handleAddStudent = (e) => {
    e.preventDefault();
    const newStu = { name, age: Number(age), class: stuClass };
    studentApi.create(newStu)
      .then(res => {
        console.log("Đã thêm:", res.data);
        // Cập nhật state students để hiển thị luôn học sinh mới:
        setStudents(prev => [...prev, res.data]);
        // Xóa nội dung form sau khi thêm thành công
        setName(""); setAge(""); setStuClass("");
      })
      .catch(err => console.error("Lỗi khi thêm:", err));
  };

  return (
    <div className="App">
      <h1>Danh sách học sinh</h1>
      
      <form onSubmit={handleAddStudent}>
        <input type="text" placeholder="Họ tên" value={name} onChange={e => setName(e.target.value)} required />
        <input type="number" placeholder="Tuổi" value={age} onChange={e => setAge(e.target.value)} required />
        <input type="text" placeholder="Lớp" value={stuClass} onChange={e => setStuClass(e.target.value)} required />
        <button type="submit">Thêm học sinh</button>
      </form>

      <table>
        <thead>
          <tr>
            <th>Họ tên</th>
            <th>Tuổi</th>
            <th>Lớp</th>
            <th>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {students.map(student => (
            <tr key={student._id}>
              <td>{student.name}</td>
              <td>{student.age}</td>
              <td>{student.class}</td>
              <td>
                <button onClick={() => navigate(`/edit/${student._id}`)}>Sửa</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default HomePage;
