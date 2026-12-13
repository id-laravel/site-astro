---
title: "Customize Laravolt dengan Tema Sendiri Part 1"
author: "Qisthi Ramadhani"
pubDatetime: 2020-05-31T12:00:00+07:00
description: "Halo semua, pada kesempatan kali ini saya akan memberi tutorial cara memasang template buatan sendiri atau beli dari marketplace untuk digunakan di…"
tags: ["dasar", "laravolt"]
---

Halo semua, pada kesempatan kali ini saya akan memberi _tutorial_ cara memasang _template_ buatan sendiri atau beli dari _marketplace_ untuk digunakan di _project_ Laravel. Dengan bantuan _platform_ **Laravolt**, sebuah teknologi apakah itu?

Jadi, singkatnya _**Laravolt**_ adalah sebuah _platform_ karya anak bangsa yang bisa digunakan untuk mempercepat pembuatan sebuah sistem informasi dalam 2 minggu. _Ga_ percaya? Coba saja langsung sendiri dan rasakan _magic_-nya!

Sebelum lanjut, disini saya akan menggunakan Laravel _long term support_ yang terakhir versi 6 dan sebuah _template_ karya _**CSS Ninja**_ bernama **Dashkit**.

> _**Disclaimer**_ dulu ya, pada _tutorial_ kali ini kita akan mengganti halaman authentication yang sebelumnya sudah disediakan oleh _platform_ Laravolt.

## Install Laravel versi 6

Cara yang paling sederhana meng-install Laravel LTS versi 6 adalah dengan _**composer**_, dengan _command_:

```bash
composer create-project --prefer-dist laravel/laravel [nama-project] "6.*"
```

![Install Laravel versi 6](/uploads/customize-laravolt-dengan-tema-sendiri-part-1-1.png)

Jangan lupa _setup file_ _**.env**_ di _project_, _lho_!

## Install Laravolt

Sebelum menambahkan Laravolt dengan _command line_, jangan lupa masuk ke _folder project_, ya! Setelah itu, _install_ Laravolt sesuai dengan dokumentasi resminya di [https://laravolt.dev/docs/installation/](https://laravolt.dev/docs/installation/).

![Install Laravolt](/uploads/customize-laravolt-dengan-tema-sendiri-part-1-3.png)

![Tampilan halaman login Laravolt](/uploads/customize-laravolt-dengan-tema-sendiri-part-1-2.png)

_Nah_, seperti yang telah saya jelaskan diatas. Untuk permulaan ini, mari kita fokuskan dulu untuk merubah halaman _authentication_, yakni halaman _**login, register**_ dan _**forgot password**_. Ekspektasi yang diharapkan adalah seperti gambar dibawah ini.

![Halaman authentication template Dashkit](/uploads/customize-laravolt-dengan-tema-sendiri-part-1-6.png)

## Publish files

Kita akan meng-_override file_ _**.blade.php**_ yang digunakan oleh Laravolt di _folder vendor_ ke _folder resources/views_ dengan sebuah _command_ yang sangat simpel:

```bash
php artisan vendor:publish --tag=laravolt-views
```

![Files hasil publikasi vendor laravolt](/uploads/customize-laravolt-dengan-tema-sendiri-part-1-8.png)

_Well_, sampai disini kita bisa meng-_customize_ tampilan _platform_ Laravolt sesuai dengan keinginan kita dengan cara meng-_edit files_ di _folder views_ yang barusan kita _publish_. Nantikan _tutorial part 2_-nya hanya di _**ID Laravel**_, _cheers_! 🍻
