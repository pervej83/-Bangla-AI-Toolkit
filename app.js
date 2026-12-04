'use strict';
const templates = {
 research: 'বিষয়টি নিয়ে গবেষণার প্রশ্ন, অনুসন্ধানের পরিকল্পনা ও নির্ভরযোগ্য উৎস যাচাইয়ের পদ্ধতি বাংলায় দাও। অনিশ্চিত তথ্য আলাদা করো এবং উৎস বানিয়ে বলো না।',
 english: 'একজন নতুন শিক্ষার্থীর জন্য সহজ ইংরেজিতে অনুশীলন তৈরি করো। ভুলগুলো বাংলায় ব্যাখ্যা করো এবং উদাহরণ দাও।',
 job: 'প্রদত্ত বাস্তব তথ্যের ভিত্তিতে চাকরির প্রস্তুতির পরামর্শ ও সাক্ষাৎকারের প্রশ্ন তৈরি করো। অভিজ্ঞতা বা যোগ্যতা বানিয়ে বলো না।',
 summary: 'প্রদত্ত লেখার মূল বক্তব্য বাংলায় সংক্ষেপ করো। লেখায় নেই এমন তথ্য যোগ করো না।'
};
const el = id => document.getElementById(id);
el('generate').addEventListener('click', () => {
 const topic = el('topic').value.trim();
 el('status').textContent = '';
 el('output').textContent = topic ? templates[el('task').value] + '\n\nবিষয় / তথ্য:\n' + topic : '';
 if (!topic) el('status').textContent = 'প্রথমে বিষয় লিখুন।';
});
el('copy').addEventListener('click', async () => {
 const value = el('output').textContent;
 if (!value) { el('status').textContent = 'প্রথমে প্রম্পট তৈরি করুন।'; return; }
 try { await navigator.clipboard.writeText(value); el('status').textContent = 'কপি হয়েছে।'; }
 catch { el('status').textContent = 'লেখাটি নির্বাচন করে হাতে কপি করুন।'; }
});
