(function () {
  if (typeof Dropzone === 'undefined') {
    return;
  }

  Dropzone.autoDiscover = false;

  function initDropzoneForInput(input) {
    if (!input || input.getAttribute('data-dropzone-initialized') === 'true') {
      return null;
    }

    if (input.type !== 'file') {
      return null;
    }

    var wrapper = document.createElement('div');
    wrapper.className = 'dropzone-file-wrapper';
    wrapper.style.border = '1px dashed #cbd5e1';
    wrapper.style.borderRadius = '6px';
    wrapper.style.padding = '12px 14px';
    wrapper.style.minWidth = '260px';
    wrapper.style.flex = '1';
    wrapper.style.background = '#f8fafc';
    wrapper.style.color = '#475569';
    wrapper.style.cursor = 'pointer';
    wrapper.style.textAlign = 'center';

    input.parentNode.insertBefore(wrapper, input);
    wrapper.appendChild(input);

    var label = document.createElement('span');
    label.className = 'dropzone-label';
    label.textContent = 'Vyberte soubor';
    wrapper.appendChild(label);

    input.style.display = 'none';
    input.setAttribute('data-dropzone-initialized', 'true');

    wrapper.addEventListener('click', function (event) {
      if (event.target.tagName === 'A' || event.target.closest('a')) {
        return;
      }
      input.click();
    });

    input.addEventListener('change', function () {
      if (input.files && input.files.length) {
        label.textContent = input.files[0].name;
      } else {
        label.textContent = 'Vyberte soubor';
      }
    });

    return null;
  }

  document.addEventListener('DOMContentLoaded', function () {
    var inputs = document.querySelectorAll('input[type="file"]');
    Array.prototype.forEach.call(inputs, initDropzoneForInput);
  });
})();
