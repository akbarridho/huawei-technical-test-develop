const fs = require('fs');
const path = require('path');
const { Parser } = require('json2csv');

const TARGET_DIR = __dirname;

const now = new Date();
const month = String(now.getMonth() + 1).padStart(2, '0');
const date = String(now.getDate()).padStart(2, '0');
const year = now.getFullYear();
const hours = String(now.getHours()).padStart(2, '0');
const minutes = String(now.getMinutes()).padStart(2, '0');

const DATE_FORMAT = `${month}${date}${year}`;
const HOUR_FORMAT = `${hours}.${minutes}`;
const FILE_NAME = `cron_${DATE_FORMAT}_${HOUR_FORMAT}.csv`;

const RESOURCE_URL = "https://dibi.bnpb.go.id/api/v1/chart/data?form_data=%7B%22slice_id%22%3A51%7D&dashboard_id=2";
const JSON_BODY = {
    "datasource": {
        "id": 1,
        "type": "table"
    },
    "force": false,
    "queries": [
        {
            "filters": [
                {
                    "col": "kategori_bencana",
                    "op": "IN",
                    "val": [
                        "Banjir",
                        "Longsor",
                        "Cuaca ekstrem",
                        "Gelombang pasang / Abrasi",
                        "Erupsi gunung api",
                        "Gempabumi",
                        "Kekeringan",
                        "Kebakaran hutan dan lahan",
                        "Tsunami"
                    ]
                },
                {
                    "col": "tahun",
                    "op": "IN",
                    "val": [
                        2026
                    ]
                },
                {
                    "col": "is_bencana",
                    "op": "IN",
                    "val": [
                        true
                    ]
                },
                {
                    "col": "dt",
                    "op": "TEMPORAL_RANGE",
                    "val": "No filter"
                }
            ],
            "extras": {
                "having": "",
                "where": ""
            },
            "applied_time_extras": {},
            "columns": [
                "id",
                {
                    "expressionType": "SQL",
                    "label": "Tanggal / Waktu Kejadian",
                    "sqlExpression": "dt"
                },
                {
                    "expressionType": "SQL",
                    "label": "Minggu",
                    "sqlExpression": "minggu"
                },
                {
                    "expressionType": "SQL",
                    "label": "Bulan",
                    "sqlExpression": "bulan"
                },
                {
                    "expressionType": "SQL",
                    "label": "Tahun",
                    "sqlExpression": "tahun"
                },
                {
                    "expressionType": "SQL",
                    "label": "Kode Provinsi",
                    "sqlExpression": "id_provinsi_sdi"
                },
                {
                    "expressionType": "SQL",
                    "label": "Provinsi",
                    "sqlExpression": "provinsi"
                },
                {
                    "expressionType": "SQL",
                    "label": "Kode Kabupaten",
                    "sqlExpression": "id_kab_sdi"
                },
                {
                    "expressionType": "SQL",
                    "label": "Kabupaten",
                    "sqlExpression": "kabupaten"
                },
                {
                    "expressionType": "SQL",
                    "label": "Kode Jenis Kejadian",
                    "sqlExpression": "id_tipe_bencana"
                },
                {
                    "expressionType": "SQL",
                    "label": "Nama Kejadian",
                    "sqlExpression": "jenis_bencana"
                },
                {
                    "expressionType": "SQL",
                    "label": "Jenis Bencana",
                    "sqlExpression": "kategori_bencana"
                },
                "is_bencana",
                {
                    "expressionType": "SQL",
                    "label": "Jumlah Kejadian",
                    "sqlExpression": "jumlah_kejadian"
                },
                {
                    "expressionType": "SQL",
                    "label": "Meninggal",
                    "sqlExpression": "meninggal"
                },
                {
                    "expressionType": "SQL",
                    "label": "Hilang",
                    "sqlExpression": "hilang"
                },
                {
                    "expressionType": "SQL",
                    "label": "Luka / Sakit",
                    "sqlExpression": "luka_sakit"
                },
                "menderita_mengungsi",
                {
                    "expressionType": "SQL",
                    "label": "Rumah Rusak Berat",
                    "sqlExpression": "rumah_rusak_berat"
                },
                {
                    "expressionType": "SQL",
                    "label": "Rumah Rusak Sedang",
                    "sqlExpression": "rumah_rusak_sedang"
                },
                {
                    "expressionType": "SQL",
                    "label": "Rumah Rusak Ringan",
                    "sqlExpression": "rumah_rusak_ringan"
                },
                {
                    "expressionType": "SQL",
                    "label": "Rumah Terendam",
                    "sqlExpression": "rumah_terendam"
                },
                {
                    "expressionType": "SQL",
                    "label": "Satuan Pendidikan Rusak",
                    "sqlExpression": "pendidikan_rusak"
                },
                {
                    "expressionType": "SQL",
                    "label": "Rumah Ibadat Rusak",
                    "sqlExpression": "rumah_ibadat_rusak"
                },
                {
                    "expressionType": "SQL",
                    "label": "Fasilitas Pelayanan Kesehatan Rusak",
                    "sqlExpression": "fasyankes_rusak"
                },
                {
                    "expressionType": "SQL",
                    "label": "Kantor Rusak",
                    "sqlExpression": "kantor_rusak"
                },
                {
                    "expressionType": "SQL",
                    "label": "Jembatan Rusak",
                    "sqlExpression": "jembatan_rusak"
                }
            ],
            "orderby": [
                [
                    "dt",
                    false
                ],
                [
                    "id_kab_bps",
                    true
                ]
            ],
            "annotation_layers": [],
            "row_limit": 50000,
            "series_limit": 0,
            "group_others_when_limit_reached": false,
            "order_desc": true,
            "url_params": {},
            "custom_params": {},
            "custom_form_data": {},
            "post_processing": [],
            "time_offsets": []
        }
    ],
    "form_data": {
        "datasource": "1__table",
        "viz_type": "table",
        "slice_id": 51,
        "url_params": {},
        "query_mode": "raw",
        "groupby": [],
        "temporal_columns_lookup": {
            "dt": true
        },
        "all_columns": [
            "id",
            {
                "expressionType": "SQL",
                "label": "Tanggal / Waktu Kejadian",
                "sqlExpression": "dt"
            },
            {
                "expressionType": "SQL",
                "label": "Minggu",
                "sqlExpression": "minggu"
            },
            {
                "expressionType": "SQL",
                "label": "Bulan",
                "sqlExpression": "bulan"
            },
            {
                "expressionType": "SQL",
                "label": "Tahun",
                "sqlExpression": "tahun"
            },
            {
                "expressionType": "SQL",
                "label": "Kode Provinsi",
                "sqlExpression": "id_provinsi_sdi"
            },
            {
                "expressionType": "SQL",
                "label": "Provinsi",
                "sqlExpression": "provinsi"
            },
            {
                "expressionType": "SQL",
                "label": "Kode Kabupaten",
                "sqlExpression": "id_kab_sdi"
            },
            {
                "expressionType": "SQL",
                "label": "Kabupaten",
                "sqlExpression": "kabupaten"
            },
            {
                "expressionType": "SQL",
                "label": "Kode Jenis Kejadian",
                "sqlExpression": "id_tipe_bencana"
            },
            {
                "expressionType": "SQL",
                "label": "Nama Kejadian",
                "sqlExpression": "jenis_bencana"
            },
            {
                "expressionType": "SQL",
                "label": "Jenis Bencana",
                "sqlExpression": "kategori_bencana"
            },
            "is_bencana",
            {
                "expressionType": "SQL",
                "label": "Jumlah Kejadian",
                "sqlExpression": "jumlah_kejadian"
            },
            {
                "expressionType": "SQL",
                "label": "Meninggal",
                "sqlExpression": "meninggal"
            },
            {
                "expressionType": "SQL",
                "label": "Hilang",
                "sqlExpression": "hilang"
            },
            {
                "expressionType": "SQL",
                "label": "Luka / Sakit",
                "sqlExpression": "luka_sakit"
            },
            "menderita_mengungsi",
            {
                "expressionType": "SQL",
                "label": "Rumah Rusak Berat",
                "sqlExpression": "rumah_rusak_berat"
            },
            {
                "expressionType": "SQL",
                "label": "Rumah Rusak Sedang",
                "sqlExpression": "rumah_rusak_sedang"
            },
            {
                "expressionType": "SQL",
                "label": "Rumah Rusak Ringan",
                "sqlExpression": "rumah_rusak_ringan"
            },
            {
                "expressionType": "SQL",
                "label": "Rumah Terendam",
                "sqlExpression": "rumah_terendam"
            },
            {
                "expressionType": "SQL",
                "label": "Satuan Pendidikan Rusak",
                "sqlExpression": "pendidikan_rusak"
            },
            {
                "expressionType": "SQL",
                "label": "Rumah Ibadat Rusak",
                "sqlExpression": "rumah_ibadat_rusak"
            },
            {
                "expressionType": "SQL",
                "label": "Fasilitas Pelayanan Kesehatan Rusak",
                "sqlExpression": "fasyankes_rusak"
            },
            {
                "expressionType": "SQL",
                "label": "Kantor Rusak",
                "sqlExpression": "kantor_rusak"
            },
            {
                "expressionType": "SQL",
                "label": "Jembatan Rusak",
                "sqlExpression": "jembatan_rusak"
            }
        ],
        "percent_metrics": [],
        "adhoc_filters": [
            {
                "clause": "WHERE",
                "comparator": "No filter",
                "expressionType": "SIMPLE",
                "operator": "TEMPORAL_RANGE",
                "subject": "dt"
            }
        ],
        "order_by_cols": [
            "[\"dt\", false]",
            "[\"id_kab_bps\", true]"
        ],
        "order_desc": true,
        "server_pagination": false,
        "server_page_length": 10,
        "row_limit": 50000,
        "percent_metric_calculation": "row_limit",
        "table_timestamp_format": "smart_date",
        "include_search": true,
        "allow_rearrange_columns": true,
        "allow_render_html": true,
        "show_cell_bars": false,
        "align_pn": true,
        "color_pn": true,
        "comparison_color_scheme": "Green",
        "conditional_formatting": [],
        "comparison_type": "values",
        "dashboards": [
            2,
            10,
            71
        ],
        "extra_form_data": {
            "filters": [
                {
                    "col": "kategori_bencana",
                    "op": "IN",
                    "val": [
                        "Banjir",
                        "Longsor",
                        "Cuaca ekstrem",
                        "Gelombang pasang / Abrasi",
                        "Erupsi gunung api",
                        "Gempabumi",
                        "Kekeringan",
                        "Kebakaran hutan dan lahan",
                        "Tsunami"
                    ]
                },
                {
                    "col": "tahun",
                    "op": "IN",
                    "val": [
                        2026
                    ]
                },
                {
                    "col": "is_bencana",
                    "op": "IN",
                    "val": [
                        true
                    ]
                }
            ]
        },
        "chart_id": 51,
        "label_colors": {},
        "shared_label_colors": [
            "Aceh",
            "Aceh Barat",
            "Aceh Barat Daya",
            "Aceh Besar",
            "Aceh Jaya",
            "Aceh Selatan",
            "Aceh Singkil",
            "Aceh Tamiang",
            "Aceh Tengah",
            "Aceh Tenggara",
            "Aceh Timur",
            "Aceh Utara",
            "Adm. Kep. Seribu",
            "Agam",
            "Alor",
            "Asahan",
            "Asmat",
            "Badung",
            "Balangan",
            "Bali",
            "Bandung",
            "Bandung Barat",
            "Banggai",
            "Banggai Kepulauan",
            "Banggai Laut",
            "Bangka",
            "Bangka Barat",
            "Bangka Selatan",
            "Bangka Tengah",
            "Bangkalan",
            "Bangli",
            "Banjar",
            "Banjarnegara",
            "Banjir",
            "Bantaeng",
            "Banten",
            "Bantul",
            "Banyuasin",
            "Banyumas",
            "Banyuwangi",
            "Barito Kuala",
            "Barito Selatan",
            "Barito Timur",
            "Barito Utara",
            "Barru",
            "Batang",
            "Batanghari",
            "Batu Bara",
            "Bekasi",
            "Belitung",
            "Belitung Timur",
            "Belu",
            "Bener Meriah",
            "Bengkalis",
            "Bengkayang",
            "Bengkulu",
            "Bengkulu Selatan",
            "Bengkulu Tengah",
            "Bengkulu Utara",
            "Berau",
            "Biak Numfor",
            "Bima",
            "Bintan",
            "Bireuen",
            "Blitar",
            "Blora",
            "Boalemo",
            "Bogor",
            "Bojonegoro",
            "Bolaang Mongondow",
            "Bolaang Mongondow Selatan",
            "Bolaang Mongondow Timur",
            "Bolaang Mongondow Utara",
            "Bombana",
            "Bondowoso",
            "Bone",
            "Bone Bolango",
            "Boven Digoel",
            "Boyolali",
            "Brebes",
            "Buleleng",
            "Bulukumba",
            "Bulungan",
            "Bungo",
            "Buol",
            "Buru",
            "Buru Selatan",
            "Buton",
            "Buton Selatan",
            "Buton Tengah",
            "Buton Utara",
            "Ciamis",
            "Cianjur",
            "Cilacap",
            "Cirebon",
            "Cuaca ekstrem",
            "DKI Jakarta",
            "Daerah Istimewa Yogyakarta",
            "Dairi",
            "Deiyai",
            "Deli Serdang",
            "Demak",
            "Dharmasraya",
            "Dogiyai",
            "Dompu",
            "Donggala",
            "Empat Lawang",
            "Ende",
            "Enrekang",
            "Erupsi gunung api",
            "Fak Fak",
            "Flores Timur",
            "Garut",
            "Gayo Lues",
            "Gelombang pasang / Abrasi",
            "Gempabumi",
            "Gianyar",
            "Gorontalo",
            "Gorontalo Utara",
            "Gowa",
            "Gresik",
            "Grobogan",
            "Gunung Mas",
            "Gunungkidul",
            "Halmahera Barat",
            "Halmahera Selatan",
            "Halmahera Tengah",
            "Halmahera Timur",
            "Halmahera Utara",
            "Hulu Sungai Selatan",
            "Hulu Sungai Tengah",
            "Hulu Sungai Utara",
            "Humbang Hasundutan",
            "Indragiri Hilir",
            "Indragiri Hulu",
            "Indramayu",
            "Intan Jaya",
            "Jambi",
            "Jawa Barat",
            "Jawa Tengah",
            "Jawa Timur",
            "Jayapura",
            "Jayawijaya",
            "Jember",
            "Jembrana",
            "Jeneponto",
            "Jepara",
            "Jombang",
            "Kalimantan Barat",
            "Kalimantan Selatan",
            "Kalimantan Tengah",
            "Kalimantan Timur",
            "Kalimantan Utara",
            "Kampar",
            "Kapuas",
            "Kapuas Hulu",
            "Karanganyar",
            "Karangasem",
            "Karawang",
            "Karimun",
            "Karo",
            "Katingan",
            "Kaur",
            "Kayong Utara",
            "Kebakaran hutan dan lahan",
            "Kebumen",
            "Kediri",
            "Keerom",
            "Kekeringan",
            "Kendal",
            "Kep. Siau Tagulandang Biaro",
            "Kepahiang",
            "Kepulauan Anambas",
            "Kepulauan Aru",
            "Kepulauan Bangka Belitung",
            "Kepulauan Mentawai",
            "Kepulauan Meranti",
            "Kepulauan Riau",
            "Kepulauan Sangihe",
            "Kepulauan Selayar",
            "Kepulauan Sula",
            "Kepulauan Talaud",
            "Kepulauan Tanimbar",
            "Kepulauan Yapen",
            "Kerinci",
            "Ketapang",
            "Klaten",
            "Klungkung",
            "Kolaka",
            "Kolaka Timur",
            "Kolaka Utara",
            "Konawe",
            "Konawe Kepulauan",
            "Konawe Selatan",
            "Konawe Utara",
            "Kota Adm. Jakarta Barat",
            "Kota Adm. Jakarta Pusat",
            "Kota Adm. Jakarta Selatan",
            "Kota Adm. Jakarta Timur",
            "Kota Adm. Jakarta Utara",
            "Kota Ambon",
            "Kota Balikpapan",
            "Kota Banda Aceh",
            "Kota Bandar Lampung",
            "Kota Bandung",
            "Kota Banjar",
            "Kota Banjarbaru",
            "Kota Banjarmasin",
            "Kota Batam",
            "Kota Batu",
            "Kota Bau Bau",
            "Kota Bekasi",
            "Kota Bengkulu",
            "Kota Bima",
            "Kota Binjai",
            "Kota Bitung",
            "Kota Blitar",
            "Kota Bogor",
            "Kota Bontang",
            "Kota Bukittinggi",
            "Kota Cilegon",
            "Kota Cimahi",
            "Kota Cirebon",
            "Kota Denpasar",
            "Kota Depok",
            "Kota Dumai",
            "Kota Gorontalo",
            "Kota Gunungsitoli",
            "Kota Jambi",
            "Kota Jayapura",
            "Kota Kediri",
            "Kota Kendari",
            "Kota Kotamobagu",
            "Kota Kupang",
            "Kota Langsa",
            "Kota Lhokseumawe",
            "Kota Lubuk Linggau",
            "Kota Madiun",
            "Kota Magelang",
            "Kota Makassar",
            "Kota Malang",
            "Kota Manado",
            "Kota Mataram",
            "Kota Medan",
            "Kota Metro",
            "Kota Mojokerto",
            "Kota Padang",
            "Kota Padang Panjang",
            "Kota Padang Sidempuan",
            "Kota Pagar Alam",
            "Kota Palangkaraya",
            "Kota Palembang",
            "Kota Palopo",
            "Kota Palu",
            "Kota Pangkal Pinang",
            "Kota Parepare",
            "Kota Pariaman",
            "Kota Pasuruan",
            "Kota Payakumbuh",
            "Kota Pekalongan",
            "Kota Pekanbaru",
            "Kota Pematangsiantar",
            "Kota Pontianak",
            "Kota Prabumulih",
            "Kota Probolinggo",
            "Kota Sabang",
            "Kota Salatiga",
            "Kota Samarinda",
            "Kota Sawahlunto",
            "Kota Semarang",
            "Kota Serang",
            "Kota Sibolga",
            "Kota Singkawang",
            "Kota Solok",
            "Kota Sorong",
            "Kota Subulussalam",
            "Kota Sukabumi",
            "Kota Sungai Penuh",
            "Kota Surabaya",
            "Kota Surakarta",
            "Kota Tangerang",
            "Kota Tangerang Selatan",
            "Kota Tanjung Balai",
            "Kota Tanjung Pinang",
            "Kota Tarakan",
            "Kota Tasikmalaya",
            "Kota Tebing Tinggi",
            "Kota Tegal",
            "Kota Ternate",
            "Kota Tidore Kepulauan",
            "Kota Tomohon",
            "Kota Tual",
            "Kota Yogyakarta",
            "Kotabaru",
            "Kotawaringin Barat",
            "Kotawaringin Timur",
            "Kuantan Singingi",
            "Kubu Raya",
            "Kudus",
            "Kulon Progo",
            "Kuningan",
            "Kupang",
            "Kutai Barat",
            "Kutai Kartanegara",
            "Kutai Timur",
            "Labuhanbatu",
            "Labuhanbatu Selatan",
            "Labuhanbatu Utara",
            "Lahat",
            "Lamandau",
            "Lamongan",
            "Lampung",
            "Lampung Barat",
            "Lampung Selatan",
            "Lampung Tengah",
            "Lampung Timur",
            "Lampung Utara",
            "Landak",
            "Langkat",
            "Lanny Jaya",
            "Lebak",
            "Lebong",
            "Lembata",
            "Lima Puluh Kota",
            "Lingga",
            "Lombok Barat",
            "Lombok Tengah",
            "Lombok Timur",
            "Lombok Utara",
            "Longsor",
            "Lumajang",
            "Luwu",
            "Luwu Timur",
            "Luwu Utara",
            "Madiun",
            "Magelang",
            "Magetan",
            "Mahakam Ulu",
            "Majalengka",
            "Majene",
            "Malaka",
            "Malang",
            "Malinau",
            "Maluku",
            "Maluku Barat Daya",
            "Maluku Tengah",
            "Maluku Tenggara",
            "Maluku Utara",
            "Mamasa",
            "Mamberamo Raya",
            "Mamberamo Tengah",
            "Mamuju",
            "Mamuju Tengah",
            "Mandailing Natal",
            "Manggarai",
            "Manggarai Barat",
            "Manggarai Timur",
            "Manokwari",
            "Manokwari Selatan",
            "Mappi",
            "Maros",
            "Maybrat",
            "Melawi",
            "Mempawah",
            "Merangin",
            "Merauke",
            "Mesuji",
            "Mimika",
            "Minahasa",
            "Minahasa Selatan",
            "Minahasa Tenggara",
            "Minahasa Utara",
            "Mojokerto",
            "Morowali",
            "Morowali Utara",
            "Muara Enim",
            "Muaro Jambi",
            "Muko Muko",
            "Muna",
            "Muna Barat",
            "Murung Raya",
            "Musi Banyuasin",
            "Musi Rawas",
            "Musi Rawas Utara",
            "Nabire",
            "Nagan Raya",
            "Nagekeo",
            "Natuna",
            "Nduga",
            "Ngada",
            "Nganjuk",
            "Ngawi",
            "Nias",
            "Nias Barat",
            "Nias Selatan",
            "Nias Utara",
            "Nunukan",
            "Nusa Tenggara Barat",
            "Nusa Tenggara Timur",
            "Ogan Ilir",
            "Ogan Komering Ilir",
            "Ogan Komering Ulu",
            "Ogan Komering Ulu Selatan",
            "Ogan Komering Ulu Timur",
            "Pacitan",
            "Padang Lawas",
            "Padang Lawas Utara",
            "Padang Pariaman",
            "Pakpak Bharat",
            "Pamekasan",
            "Pandeglang",
            "Pangandaran",
            "Pangkajene Dan Kepulauan",
            "Paniai",
            "Papua",
            "Papua Barat",
            "Papua Barat Daya",
            "Papua Pegunungan",
            "Papua Selatan",
            "Papua Tengah",
            "Parigi Moutong",
            "Pasaman",
            "Pasaman Barat",
            "Pasangkayu",
            "Paser",
            "Pasuruan",
            "Pati",
            "Pegunungan Arfak",
            "Pegunungan Bintang",
            "Pekalongan",
            "Pelalawan",
            "Pemalang",
            "Penajam Paser Utara",
            "Penukal Abab Lematang Ilir",
            "Pesawaran",
            "Pesisir Barat",
            "Pesisir Selatan",
            "Pidie",
            "Pidie Jaya",
            "Pinrang",
            "Pohuwato",
            "Polewali Mandar",
            "Ponorogo",
            "Poso",
            "Pringsewu",
            "Probolinggo",
            "Pulang Pisau",
            "Pulau Morotai",
            "Pulau Taliabu",
            "Puncak",
            "Puncak Jaya",
            "Purbalingga",
            "Purwakarta",
            "Purworejo",
            "Raja Ampat",
            "Rejang Lebong",
            "Rembang",
            "Riau",
            "Rokan Hilir",
            "Rokan Hulu",
            "Rote Ndao",
            "SUM(estimasi_kerugian_rumah)",
            "SUM(jumlah_kejadian)",
            "SUM(menderita_mengungsi)+SUM(luka_sakit)",
            "SUM(meninggal)+SUM(hilang)",
            "SUM(rumah_rusak_berat)",
            "SUM(rumah_rusak_ringan)",
            "SUM(rumah_rusak_sedang)",
            "SUM(rumah_terendam)",
            "Sabu Raijua",
            "Sambas",
            "Same as last year",
            "Samosir",
            "Sampang",
            "Sanggau",
            "Sarmi",
            "Sarolangun",
            "Sekadau",
            "Seluma",
            "Semarang",
            "Seram Bagian Barat",
            "Seram Bagian Timur",
            "Serang",
            "Serdang Bedagai",
            "Seruyan",
            "Siak",
            "Sidenreng Rappang",
            "Sidoarjo",
            "Sigi",
            "Sijunjung",
            "Sikka",
            "Simalungun",
            "Simeulue",
            "Sinjai",
            "Sintang",
            "Situbondo",
            "Sleman",
            "Solok",
            "Solok Selatan",
            "Soppeng",
            "Sorong",
            "Sorong Selatan",
            "Sragen",
            "Subang",
            "Sukabumi",
            "Sukamara",
            "Sukoharjo",
            "Sulawesi Barat",
            "Sulawesi Selatan",
            "Sulawesi Tengah",
            "Sulawesi Tenggara",
            "Sulawesi Utara",
            "Sumatera Barat",
            "Sumatera Selatan",
            "Sumatera Utara",
            "Sumba Barat",
            "Sumba Barat Daya",
            "Sumba Tengah",
            "Sumba Timur",
            "Sumbawa",
            "Sumbawa Barat",
            "Sumedang",
            "Sumenep",
            "Supiori",
            "Tabalong",
            "Tabanan",
            "Takalar",
            "Tambrauw",
            "Tana Tidung",
            "Tana Toraja",
            "Tanah Bumbu",
            "Tanah Datar",
            "Tanah Laut",
            "Tangerang",
            "Tanggamus",
            "Tanjung Jabung Barat",
            "Tanjung Jabung Timur",
            "Tapanuli Selatan",
            "Tapanuli Tengah",
            "Tapanuli Utara",
            "Tapin",
            "Tasikmalaya",
            "Tebo",
            "Tegal",
            "Teluk Bintuni",
            "Teluk Wondama",
            "Temanggung",
            "Timor Tengah Selatan",
            "Timor Tengah Utara",
            "Toba",
            "Tojo Una Una",
            "Toli Toli",
            "Tolikara",
            "Toraja Utara",
            "Trenggalek",
            "Tsunami",
            "Tuban",
            "Tulang Bawang",
            "Tulang Bawang Barat",
            "Tulungagung",
            "Wajo",
            "Wakatobi",
            "Waropen",
            "Way Kanan",
            "Wonogiri",
            "Wonosobo",
            "Yahukimo",
            "ratio__Rp rumah (jt)__Rp rumah (jt)",
            "ratio__jiwa_terdampak__jiwa_terdampak",
            "ratio__n_kejadian__n_kejadian"
        ],
        "map_label_colors": {},
        "color_scheme": "supersetColors",
        "extra_filters": [],
        "dataMask": {
            "6": {
                "id": "6",
                "extraFormData": {},
                "filterState": {},
                "ownState": {}
            },
            "7": {
                "id": "7",
                "extraFormData": {},
                "filterState": {},
                "ownState": {}
            },
            "8": {
                "id": "8",
                "extraFormData": {},
                "filterState": {},
                "ownState": {}
            },
            "9": {
                "id": "9",
                "extraFormData": {},
                "filterState": {},
                "ownState": {}
            },
            "16": {
                "id": "16",
                "extraFormData": {},
                "filterState": {},
                "ownState": {}
            },
            "22": {
                "id": "22",
                "extraFormData": {},
                "filterState": {},
                "ownState": {}
            },
            "25": {
                "id": "25",
                "extraFormData": {},
                "filterState": {},
                "ownState": {}
            },
            "26": {
                "id": "26",
                "extraFormData": {},
                "filterState": {},
                "ownState": {}
            },
            "27": {
                "id": "27",
                "extraFormData": {},
                "filterState": {},
                "ownState": {}
            },
            "28": {
                "id": "28",
                "extraFormData": {},
                "filterState": {},
                "ownState": {}
            },
            "29": {
                "id": "29",
                "extraFormData": {},
                "filterState": {},
                "ownState": {}
            },
            "30": {
                "id": "30",
                "extraFormData": {},
                "filterState": {},
                "ownState": {}
            },
            "31": {
                "id": "31",
                "extraFormData": {},
                "filterState": {},
                "ownState": {}
            },
            "33": {
                "id": "33",
                "extraFormData": {},
                "filterState": {},
                "ownState": {}
            },
            "34": {
                "id": "34",
                "extraFormData": {},
                "filterState": {},
                "ownState": {}
            },
            "35": {
                "id": "35",
                "extraFormData": {},
                "filterState": {},
                "ownState": {}
            },
            "36": {
                "id": "36",
                "extraFormData": {},
                "filterState": {},
                "ownState": {}
            },
            "37": {
                "id": "37",
                "extraFormData": {},
                "filterState": {},
                "ownState": {}
            },
            "38": {
                "id": "38",
                "extraFormData": {},
                "filterState": {},
                "ownState": {}
            },
            "39": {
                "id": "39",
                "extraFormData": {},
                "filterState": {},
                "ownState": {}
            },
            "40": {
                "id": "40",
                "extraFormData": {},
                "filterState": {},
                "ownState": {}
            },
            "41": {
                "id": "41",
                "extraFormData": {},
                "filterState": {},
                "ownState": {}
            },
            "42": {
                "id": "42",
                "extraFormData": {},
                "filterState": {},
                "ownState": {}
            },
            "43": {
                "id": "43",
                "extraFormData": {},
                "filterState": {},
                "ownState": {}
            },
            "44": {
                "id": "44",
                "extraFormData": {},
                "filterState": {},
                "ownState": {}
            },
            "45": {
                "id": "45",
                "extraFormData": {},
                "filterState": {},
                "ownState": {}
            },
            "46": {
                "id": "46",
                "extraFormData": {},
                "filterState": {},
                "ownState": {}
            },
            "47": {
                "id": "47",
                "extraFormData": {},
                "filterState": {},
                "ownState": {}
            },
            "48": {
                "id": "48",
                "extraFormData": {},
                "filterState": {},
                "ownState": {}
            },
            "51": {
                "id": "51",
                "extraFormData": {},
                "filterState": {},
                "ownState": {}
            },
            "NATIVE_FILTER-55yh6Cj7BCHg6SL6IFhmG": {
                "id": "NATIVE_FILTER-55yh6Cj7BCHg6SL6IFhmG",
                "extraFormData": {},
                "filterState": {},
                "ownState": {}
            },
            "NATIVE_FILTER-V1yPJ2OslNByF4yR34Ihs": {
                "id": "NATIVE_FILTER-V1yPJ2OslNByF4yR34Ihs",
                "extraFormData": {},
                "filterState": {},
                "ownState": {}
            },
            "NATIVE_FILTER-1cHNAi8y2_7jb3MXSe4an": {
                "id": "NATIVE_FILTER-1cHNAi8y2_7jb3MXSe4an",
                "extraFormData": {
                    "filters": [
                        {
                            "col": "kategori_bencana",
                            "op": "IN",
                            "val": [
                                "Banjir",
                                "Longsor",
                                "Cuaca ekstrem",
                                "Gelombang pasang / Abrasi",
                                "Erupsi gunung api",
                                "Gempabumi",
                                "Kekeringan",
                                "Kebakaran hutan dan lahan",
                                "Tsunami"
                            ]
                        }
                    ]
                },
                "filterState": {
                    "validateMessage": false,
                    "label": "Banjir, Longsor, Cuaca ekstrem, Gelombang pasang / Abrasi, Erupsi gunung api, Gempabumi, Kekeringan, Kebakaran hutan dan lahan, Tsunami",
                    "value": [
                        "Banjir",
                        "Longsor",
                        "Cuaca ekstrem",
                        "Gelombang pasang / Abrasi",
                        "Erupsi gunung api",
                        "Gempabumi",
                        "Kekeringan",
                        "Kebakaran hutan dan lahan",
                        "Tsunami"
                    ],
                    "excludeFilterValues": true
                },
                "ownState": {}
            },
            "NATIVE_FILTER-igoYBoV4ZQPB52DL0WBYt": {
                "id": "NATIVE_FILTER-igoYBoV4ZQPB52DL0WBYt",
                "extraFormData": {
                    "filters": [
                        {
                            "col": "tahun",
                            "op": "IN",
                            "val": [
                                2026
                            ]
                        }
                    ]
                },
                "filterState": {
                    "label": "2026",
                    "value": [
                        2026
                    ],
                    "excludeFilterValues": true
                },
                "ownState": {}
            },
            "NATIVE_FILTER-hH7F5ISgzb8ce4aQKXbD0": {
                "id": "NATIVE_FILTER-hH7F5ISgzb8ce4aQKXbD0",
                "extraFormData": {
                    "filters": [
                        {
                            "col": "is_bencana",
                            "op": "IN",
                            "val": [
                                true
                            ]
                        }
                    ]
                },
                "filterState": {
                    "validateMessage": false,
                    "label": "TRUE",
                    "value": [
                        true
                    ],
                    "excludeFilterValues": true
                },
                "ownState": {}
            },
            "NATIVE_FILTER-b651YVW-umtsR3tqxEKT3": {
                "id": "NATIVE_FILTER-b651YVW-umtsR3tqxEKT3",
                "extraFormData": {},
                "filterState": {},
                "ownState": {}
            },
            "NATIVE_FILTER-2QeU9yJfg-urhZOuokI2O": {
                "id": "NATIVE_FILTER-2QeU9yJfg-urhZOuokI2O",
                "extraFormData": {},
                "filterState": {},
                "ownState": {}
            }
        },
        "extraControls": {},
        "dashboardId": 2,
        "force": false,
        "result_format": "json",
        "result_type": "full",
        "include_time": false
    },
    "result_format": "json",
    "result_type": "full"
};

async function runCollection() {
  try {
    const response = await fetch(RESOURCE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(JSON_BODY)
    });

    const json = await response.json();

    const filteredData = json.result[0].data;

    const json2csvParser = new Parser();
    const csvOutput = json2csvParser.parse(filteredData);

    const finalDestination = path.join(TARGET_DIR, FILE_NAME);
    fs.writeFileSync(finalDestination, csvOutput, 'utf-8');

    console.log(`Berhasil mengoleksi data: ${FILE_NAME}`);

  } catch (error) {
    console.error('Gagal memproses JSON:', error.message);
  }
}

runCollection();