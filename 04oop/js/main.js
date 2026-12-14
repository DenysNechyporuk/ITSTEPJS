// Task 1
class PrintMachine
{
    constructor(fontSize, color, fontFamily)
    {
        this.fontSize = fontSize;
        this.color = color;
        this.fontFamily = fontFamily;
    }

    print(text)
    {
        document.write(`<p style="font-size:${this.fontSize}px; color:${this.color}; font-family:${this.fontFamily}">${text}</p>`);
    }
}

// Task 2
class News
{
    constructor(title, text, tags, date)
    {
        this.title = title;
        this.text = text;
        this.tags = tags;
        this.date = date;
    }

    getDateText()
    {
        let days = Math.floor((new Date() - this.date) / (1000 * 60 * 60 * 24));
        if (days < 1)
            return "сьогодні";
        if (days < 7)
            return `${days} днів тому`;
        return this.date.toLocaleDateString("uk-UA");
    }

    print()
    {
        document.write(`
            <article>
                <h2>${this.title}</h2>
                <p class="date">${this.getDateText()}</p>
                <p>${this.text}</p>
                <p class="tags">${this.tags.map(tag => "#" + tag).join(" ")}</p>
            </article>
        `);
    }
}

// Task 3
class NewsFeed
{
    constructor()
    {
        this.news = [];
    }

    get count()
    {
        return this.news.length;
    }

    printAll()
    {
        this.news.forEach(item => item.print());
    }

    add(item)
    {
        this.news.push(item);
    }

    remove(title)
    {
        this.news = this.news.filter(item => item.title != title);
    }

    sortByDate()
    {
        this.news.sort((a, b) => b.date - a.date);
    }

    findByTag(tag)
    {
        return this.news.filter(item => item.tags.includes(tag));
    }
}

// Tests
let printer = new PrintMachine(24, "purple", "Georgia");
printer.print("Hello from PrintMachine!");

function daysAgo(days)
{
    let date = new Date();
    date.setDate(date.getDate() - days);
    return date;
}

let lorem = "Lorem Ipsum is simply dummy text of the printing and typesetting industry.";

let feed = new NewsFeed();
feed.add(new News("What is Lorem Ipsum?", lorem, ["lorem", "ipsum", "text"], daysAgo(2)));
feed.add(new News("Old news", lorem, ["text"], daysAgo(30)));
feed.add(new News("Fresh news", lorem, ["lorem"], daysAgo(0)));
feed.add(new News("To delete", lorem, ["temp"], daysAgo(5)));

feed.remove("To delete");
document.write(`<h1>News feed (${feed.count})</h1>`);
feed.sortByDate();
feed.printAll();

document.write(`<h1>Search by tag "lorem"</h1>`);
feed.findByTag("lorem").forEach(item => item.print());
