export function toggleBooking() {
    const main = document.querySelector('main');
    main.innerHTML = '';
    main.innerHTML = `
        <section>
            <h1>Boka bord</h1>
            <p> Vi håller bordet i 15 minuter </p>
        </section>
        <form>
            <div>
            <label for="name">Namn</label>
            <input type="text" id="name" name="name">
            </div>
            <div>
            <label for="email">E-post</label>
            <input type="email" id="email" name="email">
            </div>
            <div>
            <label for="date">Datum</label>
            <input type="date" id="date" name="date">
            </div>
             <div>
      <label for="time">Tid</label>
      <select id="time" name="time">
        <option value="">Välj tid</option>
        <option>10.00</option>
        <option>12.00</option>
        <option>14.00</option>
        <option>16.00</option>
      </select>
    </div>
    <div>
      <label for="guests">Antal personer</label>
      <input type="number" id="guests" name="guests">
    </div>
    <div>
      <label for="message">Meddelande (valfritt)</label>
      <textarea id="message" name="message"
        rows="4"></textarea>
    </div>
    <button type="submit">Skicka bokning</button>
  </form>
    `;
}