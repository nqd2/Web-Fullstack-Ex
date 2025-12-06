import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import studentApi from '../api/student.api';

function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [stuClass, setStuClass] = useState("");

  useEffect(() => {
    studentApi.getById(id)
      .then(res => {
        setName(res.data.name);
        setAge(res.data.age);
        setStuClass(res.data.class);
      })
      .catch(err => console.error(err));
  }, [id]);

  const handleUpdate = (e) => {
    e.preventDefault();
    studentApi.update(id, {
      name, age: Number(age), class: stuClass
    })
      .then(res => {
        console.log("Đã cập nhật:", res.data);
        // Có thể điều hướng về trang chủ hoặc cập nhật state global
        navigate("/");
      })
      .catch(err => console.error("Lỗi khi cập nhật:", err));
  };

  return (
    <div>
      <h2>Chỉnh sửa học sinh</h2>
      <form onSubmit={handleUpdate}>
        <input type="text" value={name} onChange={e => setName(e.target.value)} required />
        <input type="number" value={age} onChange={e => setAge(e.target.value)} required />
        <input type="text" value={stuClass} onChange={e => setStuClass(e.target.value)} required />
        <button type="submit">Cập nhật</button>
      </form>
    </div>
  );
}

export default EditStudent;
