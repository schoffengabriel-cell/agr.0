* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  scroll-behavior: smooth;
}

body {
  font-family: Arial, Helvetica, sans-serif;
  background: #090d12;
  color: #e8e8e8;
  line-height: 1.7;
}

.navbar {
  position: fixed;
  top: 0;
  width: 100%;
  padding: 16px 8%;
  background: rgba(5, 8, 12, 0.9);
  backdrop-filter: blur(10px);
  display: flex;
  justify-content: space-between;
  align-items: center;
  z-index: 1000;
  border-bottom: 1px solid rgba(76, 175, 80, 0.25);
}

.logo {
  font-size: 24px;
  font-weight: bold;
  color: #66bb6a;
}

.navbar ul {
  display: flex;
  gap: 22px;
  list-style: none;
}

.navbar a {
  color: white;
  text-decoration: none;
  transition: 0.3s;
}

.navbar a:hover {
  color: #66bb6a;
}

.menu-btn {
  display: none;
  background: #1b5e20;
  color: white;
  border: 0;
  padding: 8px 12px;
  border-radius: 8px;
}

.hero {
  min-height: 100vh;
  background:
    linear-gradient(rgba(0,0,0,.65), rgba(0,0,0,.75)),
    url("https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1600");
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
  display: flex;
  align-items: center;
  padding: 0 10%;
}

.hero-text {
  max-width: 780px;
  animation: subir 1.2s ease;
}

.tag {
  background: rgba(76, 175, 80, 0.16);
  border: 1px solid #4caf50;
  color: #9be29f;
  padding: 8px 14px;
  border-radius: 30px;
}

.hero h1 {
  font-size: 85px;
  color: #66bb6a;
  margin-top: 22px;
  line-height: 1;
}

.hero h2 {
  font-size: 42px;
  margin-bottom: 20px;
}

.hero p {
  font-size: 21px;
  max-width: 680px;
}

.section {
  padding: 90px 10%;
}

.section h2 {
  color: #66bb6a;
  font-size: 36px;
  margin-bottom: 24px;
}

.section p {
  margin-bottom: 16px;
  font-size: 18px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 22px;
}

.card {
  background: #121923;
  padding: 26px;
  border-radius: 18px;
  border: 1px solid rgba(76, 175, 80, .18);
  transition: .35s;
}

.card:hover {
  transform: translateY(-10px) scale(1.02);
  box-shadow: 0 0 28px rgba(76, 175, 80, .24);
  border-color: #4caf50;
}

.card h3 {
  color: #8de28f;
  margin-bottom: 10px;
}

.stats-box {
  display: flex;
  justify-content: center;
  gap: 38px;
  flex-wrap: wrap;
}

.stats-box div {
  background: #121923;
  width: 230px;
  padding: 30px;
  text-align: center;
  border-radius: 18px;
  border: 1px solid rgba(76,175,80,.25);
}

.stats-box span {
  font-size: 54px;
  color: #66bb6a;
  font-weight: bold;
}

.quiz-card {
  background: #121923;
  border: 1px solid rgba(76,175,80,.25);
  padding: 28px;
  border-radius: 18px;
  max-width: 760px;
}

.opcoes {
  display: grid;
  gap: 12px;
  margin: 20px 0;
}

.opcoes button,
#iniciarQuiz {
  background: #1b5e20;
  color: white;
  border: 1px solid #66bb6a;
  padding: 14px;
  border-radius: 10px;
  cursor: pointer;
  transition: .3s;
  font-size: 16px;
}

.opcoes button:hover,
#iniciarQuiz:hover {
  background: #2e7d32;
  transform: scale(1.02);
}

.correta {
  background: #2e7d32 !important;
}

.errada {
  background: #8b1e1e !important;
}

#resultado {
  font-weight: bold;
  color: #9be29f;
}

details {
  background: #121923;
  margin-bottom: 14px;
  padding: 20px;
  border-radius: 14px;
  border: 1px solid rgba(76,175,80,.18);
}

summary {
  cursor: pointer;
  color: #8de28f;
  font-weight: bold;
  font-size: 18px;
}

footer {
  background: #030507;
  text-align: center;
  padding: 38px;
  border-top: 1px solid rgba(76,175,80,.2);
}

#topo {
  position: fixed;
  right: 22px;
  bottom: 22px;
  width: 52px;
  height: 52px;
  border: 0;
  border-radius: 50%;
  background: #4caf50;
  color: white;
  font-size: 24px;
  cursor: pointer;
  display: none;
}

.reveal {
  opacity: 0;
  transform: translateY(35px);
  transition: 0.8s;
}

.reveal.active {
  opacity: 1;
  transform: translateY(0);
}

@keyframes subir {
  from { opacity: 0; transform: translateY(35px); }
  to { opacity: 1; transform: translateY(0); }
}

@media (max-width: 760px) {
  .menu-btn { display: block; }

  .navbar ul {
    display: none;
    position: absolute;
    top: 62px;
    right: 8%;
    background: #101720;
    flex-direction: column;
    padding: 20px;
    border-radius: 12px;
  }

  .navbar ul.ativo {
    display: flex;
  }

  .hero h1 {
    font-size: 52px;
  }

  .hero h2 {
    font-size: 30px;
  }

  .hero p {
    font-size: 18px;
  }
}
