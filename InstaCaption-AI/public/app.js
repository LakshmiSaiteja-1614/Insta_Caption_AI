const $ = id => document.getElementById(id);
let token = localStorage.getItem('token');
let user = localStorage.getItem('name');
let mode = 'generate-caption';
let register = false;
let image = '';
let all = [];
let shown = [];
let pendingGeneration = false;

const toast = message => {
  $('toast').textContent = message;
  $('toast').style.display = 'block';
  setTimeout(() => $('toast').style.display = 'none', 4000);
};

async function api(path, method = 'GET', body) {
  const response = await fetch('/api/' + path, {
    method,
    headers: {
      'Content-Type': 'application/json',
      Authorization: 'Bearer ' + token
    },
    ...(body ? { body: JSON.stringify(body) } : {})
  });
  const data = await response.json();
  if (!response.ok) throw Error(data.error || 'Request failed');
  return data;
}

const tabs = [
  ['Dashboard', '▦', '#a78bfa', 'generate-caption'],
  ['Caption studio', '✦', '#c084fc', 'generate-caption'],
  ['Image to caption', '▧', '#f472b6', 'image-caption'],
  ['Hashtags', '#', '#22d3ee', 'generate-hashtags'],
  ['Remix', '↻', '#fb923c', 'remix'],
  ['Saved', '☆', '#fbbf24', 'saved'],
  ['History', '◷', '#60a5fa', 'history']
];

tabs.forEach(([name, icon, color, key]) => {
  const button = document.createElement('button');
  const symbol = document.createElement('i');
  symbol.textContent = icon;
  symbol.style.color = color;
  button.append(symbol, name);
  button.onclick = () => {
    document.querySelectorAll('nav button').forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    mode = key;
    $('heading').textContent = name;
    $('studio').hidden = ['saved', 'history'].includes(key);
    $('resultTitle').textContent = key === 'saved'
      ? 'Saved captions'
      : key === 'history' ? 'Generation history' : 'Generated captions';
    render(key === 'saved' ? all.filter(item => item.saved) : key === 'history' ? all : []);
  };
  $('nav').append(button);
});

[
  'Aesthetic', 'Funny', 'Professional', 'Motivational', 'Romantic', 'Travel',
  'Lifestyle', 'Fashion', 'Business', 'Fitness', 'Festival', 'Minimalist'
].forEach(style => $('style').add(new Option(style)));

function stats() {
  $('stats').replaceChildren();
  [
    ['Captions', all.filter(item => item.kind !== 'generate-hashtags').length],
    ['Saved', all.filter(item => item.saved).length],
    ['Hashtag sets', all.filter(item => item.kind === 'generate-hashtags').length]
  ].forEach(([label, count]) => {
    const item = document.createElement('div');
    item.className = 'stat';
    const value = document.createElement('strong');
    value.textContent = count;
    item.append(label, value);
    $('stats').append(item);
  });
}

async function refresh() {
  if (token) {
    try {
      all = await api('captions');
    } catch (error) {
      toast(error.message);
    }
  } else {
    all = [];
  }
  stats();
  $('account').textContent = token ? user : 'Sign in';
  $('logout').hidden = !token;
}

function render(items) {
  shown = items;
  $('results').replaceChildren();
  if (!items.length) {
    $('results').textContent = 'No captions here yet.';
    return;
  }

  items.forEach(caption => {
    const article = document.createElement('article');
    article.className = 'result';
    const text = document.createElement('div');
    text.textContent = caption.text;
    const actions = document.createElement('div');
    actions.className = 'actions';

    const addAction = (label, action) => {
      const button = document.createElement('button');
      button.textContent = label;
      button.onclick = async () => {
        try {
          await action();
        } catch (error) {
          toast(error.message);
        }
      };
      actions.append(button);
    };

    addAction('Copy', async () => {
      await navigator.clipboard.writeText(caption.text);
      toast('Copied');
    });
    addAction(caption.saved ? 'Unsave' : 'Save', async () => {
      Object.assign(caption, await api('captions/' + caption._id, 'PATCH', { saved: !caption.saved }));
      await refresh();
      render(mode === 'saved' ? all.filter(item => item.saved) : items);
    });
    addAction('Edit', async () => {
      const updatedText = prompt('Edit caption', caption.text);
      if (updatedText !== null) {
        Object.assign(caption, await api('captions/' + caption._id, 'PATCH', { text: updatedText }));
        render(items);
      }
    });
    addAction('Preview', () => {
      $('preview').textContent = caption.text;
    });
    addAction('Remix', () => {
      $('description').value = caption.text;
      mode = 'remix';
      $('studio').hidden = false;
      $('heading').textContent = 'Remix';
      window.scrollTo(0, 0);
    });
    addAction('Delete', async () => {
      await api('captions/' + caption._id, 'DELETE');
      await refresh();
      render(items.filter(item => item._id !== caption._id));
    });

    article.append(text, actions);
    $('results').append(article);
  });
}

$('account').onclick = () => $('modal').showModal();
$('close').onclick = () => {
  pendingGeneration = false;
  $('modal').close();
};
$('toggle').onclick = () => {
  register = !register;
  $('name').hidden = !register;
  $('name').required = register;
  $('authTitle').textContent = register ? 'Create account' : 'Sign in';
  $('toggle').textContent = register ? 'Already registered?' : 'Create account';
};

$('authForm').onsubmit = async event => {
  event.preventDefault();
  try {
    const result = await api('auth/' + (register ? 'register' : 'login'), 'POST', {
      name: $('name').value,
      email: $('email').value,
      password: $('password').value
    });
    token = result.token;
    user = result.name;
    localStorage.setItem('token', token);
    localStorage.setItem('name', user);
    $('modal').close();
    await refresh();
    render([]);
    if (pendingGeneration) {
      pendingGeneration = false;
      await generateCaptions();
    }
  } catch (error) {
    toast(error.message);
  }
};

$('logout').onclick = () => {
  localStorage.clear();
  token = null;
  user = null;
  refresh();
  render([]);
};

$('image').onchange = () => {
  const file = $('image').files[0];
  if (!file) {
    image = '';
    $('photo').textContent = 'Your image appears here';
    return;
  }
  if (file.size > 4 * 1024 * 1024 || !['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) {
    toast('Choose PNG, JPEG or WEBP under 4 MB');
    $('image').value = '';
    image = '';
    $('photo').textContent = 'Your image appears here';
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    image = reader.result;
    const previewImage = document.createElement('img');
    previewImage.src = image;
    previewImage.alt = 'Uploaded post';
    $('photo').replaceChildren(previewImage);
  };
  reader.readAsDataURL(file);
};

async function generateCaptions() {
  if (!token) {
    pendingGeneration = true;
    $('modal').showModal();
    return;
  }

  const button = $('generate');
  button.disabled = true;
  button.textContent = 'Generating…';
  try {
    const body = { image };
    ['description', 'style', 'language', 'length', 'count', 'keywords', 'audience', 'emoji']
      .forEach(key => { body[key] = $(key).value; });
    const captions = await api('ai/' + mode, 'POST', body);
    render(captions);
    $('preview').textContent = captions[0]?.text || '';
    await refresh();
  } catch (error) {
    toast(error.message);
  } finally {
    button.disabled = false;
    button.textContent = '✦ Generate captions';
  }
}

$('generate').onclick = generateCaptions;
$('export').onclick = () => {
  const csv = 'Caption,Style\n' + shown.map(caption =>
    [caption.text, caption.style].map(value =>
      '"' + String(value || '').replace(/"/g, '""') + '"'
    ).join(',')
  ).join('\n');
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
  link.download = 'captions.csv';
  link.click();
  URL.revokeObjectURL(link.href);
};

document.addEventListener('pointermove', event => {
  $('cursor').style.left = event.clientX + 'px';
  $('cursor').style.top = event.clientY + 'px';
});

refresh();
render([]);
