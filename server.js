import http from "http";

const PORT = 3000;

const server = http.createServer((req, res) => {
    const url = req.url;

    // Set content type to HTML
    res.setHeader("Content-Type", "text/html");

    // Home page
    if (url === "/") {
        res.statusCode = 200;

        res.end(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>My College</title>
            </head>
            <body>
                <h1>Welcome to My College</h1>
                <p>Welcome to the official website of My College.</p>

                <nav>
                    <a href="/">Home</a> |
                    <a href="/home">Home Page</a> |
                    <a href="/about">About</a>
                </nav>
            </body>
            </html>
        `);
    }

    // Home page
    else if (url === "/home") {
        res.statusCode = 200;

        res.end(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Home Page</title>
            </head>
            <body>
                <h1>Home Page</h1>
                <p>This is the home page of My College.</p>

                <nav>
                    <a href="/">Welcome</a> |
                    <a href="/about">About Computer Science</a>
                </nav>
            </body>
            </html>
        `);
    }

    // About page
    else if (url === "/about") {
        res.statusCode = 200;

        res.end(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>About Computer Science</title>
            </head>
            <body>
                <h1>Computer Science Department</h1>
                <p>
                    The Computer Science Department provides quality
                    education in programming, software development,
                    databases, networking, and modern technologies.
                </p>

                <nav>
                    <a href="/">Welcome</a> |
                    <a href="/home">Home</a>
                </nav>
            </body>
            </html>
        `);
    }

    // Invalid URL
    else {
        res.statusCode = 404;

        res.end(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>404 - Page Not Found</title>
            </head>
            <body>
                <h1>404 - Page Not Found</h1>
                <p>The requested page does not exist.</p>

                <a href="/">Go to Home</a>
            </body>
            </html>
        `);
    }
});

// Start the server
server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});