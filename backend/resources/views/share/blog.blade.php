<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>{{ $blog->title }} | Nordsafe EHS</title>
    <meta property="og:title" content="{{ $blog->title }}">
    <meta property="og:description" content="{{ $blog->excerpt }}">
    <meta property="og:type" content="article">
    <meta property="og:url" content="{{ url()->current() }}">
    <meta property="og:image" content="{{ $imageUrl }}">
    <meta property="article:published_time" content="{{ $blog->published_at }}">
    <meta property="article:author" content="{{ $blog->author }}">
    <meta property="article:section" content="{{ $blog->category }}">
</head>
<body>
    <script>
        // Only redirect real browsers
        if (!/facebookexternalhit|Twitterbot|Slackbot|LinkedInBot/i.test(navigator.userAgent)) {
            window.location.href = "https://frontend.nordsafe-ehs.com/blog/{{ $blog->id }}";
        }
    </script>
</body>
</html>
