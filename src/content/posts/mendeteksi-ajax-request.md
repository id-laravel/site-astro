---
title: "Mendeteksi Ajax Request"
author: "Bayu Hendra Winata"
pubDatetime: 2013-10-19T12:00:00+07:00
description: "Dua cara mendeteksi request Ajax di Laravel: Request::wantsJson() dan Request::ajax()."
tags: ["tips"]
---

```php
if (Request::wantsJson())
{
    // your beautiful code here...
}

// atau

if (Request::ajax())
{
    // your beautiful code here...
}
```
