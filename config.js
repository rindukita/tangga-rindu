/* PENGATURAN TURN (server perantara cadangan).
   Isi dua baris username dan password dari dashboard ExpressTURN.
   Kalau dikosongkan, game memakai pengaturan bawaan PeerJS. */
window.TR_TURN = {
  username: '000000002114075151',
  password: 'sCT+Fr4SmC2rxIcX9D7VN6Pg8XE=',
  // Samakan dengan alamat yang tertulis di dashboard-mu kalau berbeda.
  stun: 'stun:stun.expressturn.com:3478',
  urls: [
    'turn:relay1.expressturn.com:3478?transport=udp',
    'turn:relay1.expressturn.com:3478?transport=tcp',
    'turns:relay1.expressturn.com:443?transport=tcp'
  ]
};
