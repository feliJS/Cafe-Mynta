export function toggleMenu() {
    const main = document.querySelector('main');
    main.innerHTML = `
        <section>
            <h1>Meny</h1>
            <p> Allt bakas och lagas här på cafeet. Fråga oss om allergier. </p>
        </section>
        <article>
            <h2>Kaffe och te</h2>
            <ul>
                <li><p>Kaffe</p> <p>10 kr</p></li>
                <li><p>Kaffe</p> <p>10 kr</p></li>
                <li><p>Kaffe</p> <p>10 kr</p></li>
                <li><p>Kaffe</p> <p>10 kr</p></li>
            </ul>
        </article>
        <article>
            <h2>Fikabröd</h2>
            <ul>
                <li><p>Fikabröd</p> <p>10 kr</p></li>
                <li><p>Fikabröd</p> <p>10 kr</p></li>
                <li><p>Fikabröd</p> <p>10 kr</p></li>
                <li><p>Fikabröd</p> <p>10 kr</p></li>
            </ul>
        </article>
        <article>
            <h2>Lunch 11-14</h2>
            <ul>
                <li><p>Kaffe</p> <p>10 kr</p></li>
                <li><p>Kaffe</p> <p>10 kr</p></li>
                <li><p>Kaffe</p> <p>10 kr</p></li>
                <li><p>Kaffe</p> <p>10 kr</p></li>
            </ul>
        </article>
    
    `;
}