import {useEffect, useState} from 'react';

export default function Rooms({onBookRoom}) {
  const [rooms, setRooms] = useState([]);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    fetch('/api/rooms')
      .then((response) => {
        if (!response.ok) throw new Error('bad response');
        return response.json();
      })
      .then((data) => {
        setRooms(data);
        setStatus('ready');
      })
      .catch(() => setStatus('error'));
  }, []);

  return (
    <section aria-label="Danh sách phòng họp">
      <p className="rooms-subtitle">Chọn phòng họp phù hợp và đặt lịch nhanh chóng</p>
      {status === 'loading' && <p className="rooms-subtitle">Đang tải danh sách phòng...</p>}
      {status === 'error' && <p className="rooms-subtitle">Không tải được danh sách phòng.</p>}
      <div className="room-grid">
        {rooms.map((room) => (
          <article key={room.id} className="room-card">
            <div className="room-card-info">
              <h2 className="room-name">{room.name}</h2>
              <p className="room-capacity">Sức chứa: {room.capacity} người</p>
            </div>
            <button type="button" className="btn-primary room-book-btn" onClick={() => onBookRoom(room.id)}>
              Đặt phòng này
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}