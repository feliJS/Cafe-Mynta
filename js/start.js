export function toggleStart() {
    const main = document.querySelector('main');
    main.innerHTML = `

  <section>
    <img src="images/hero.jpg" alt="En kopp kaffe
      och en kanelbulle på ett träbord">
    <h1>Kaffe, fika och en stund för dig själv</h1>
    <p>Nybryggt kaffe och hembakat fikabröd
      mitt i Malmö.</p>
    <button onclick="updateView('booking')">Boka bord</button>
  </section>
  <section>
    <h2>Det här är Café Mynta</h2>
    <article>
      <img src="images/coffee.jpg"
        alt="Espresso som rinner ner i en kopp">
      <h3>Kaffe från lokala rosterier</h3>
      <p>Vi brygger bönor från rosterier
        i Skåne och byter sort varje vecka.</p>
    </article>
    <!-- Cards 2 and 3: same structure -->
  </section>
    <section>
    <img src="images/about.jpg"
      alt="Baristan häller upp mjölk i en kopp">
    <h2>Öppettider</h2>
    <dl>
      <dt>Måndag–fredag</dt><dd>07.30–18.00</dd>
      <dt>Lördag</dt><dd>09.00–17.00</dd>
      <dt>Söndag</dt><dd>10.00–16.00</dd>
    </dl>
    <p>Storgatan 12, 211 42 Malmö</p>
  </section>

`;
}