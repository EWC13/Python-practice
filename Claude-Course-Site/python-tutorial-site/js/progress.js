// Shared progress tracking, backed by localStorage.
// Data shape: { [courseId]: { [lessonId]: { lesson: bool, project: bool } } }

var PROGRESS_STORAGE_KEY = 'pythonTutorialProgress';

function getProgress() {
  try {
    return JSON.parse(localStorage.getItem(PROGRESS_STORAGE_KEY)) || {};
  } catch (e) {
    return {};
  }
}

function saveProgress(data) {
  localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(data));
}

function isComplete(courseId, lessonId, kind) {
  var data = getProgress();
  return !!(data[courseId] && data[courseId][lessonId] && data[courseId][lessonId][kind]);
}

function setComplete(courseId, lessonId, kind, value) {
  var data = getProgress();
  if (!data[courseId]) data[courseId] = {};
  if (!data[courseId][lessonId]) data[courseId][lessonId] = {};
  data[courseId][lessonId][kind] = value;
  saveProgress(data);
}

function toggleComplete(courseId, lessonId, kind) {
  var next = !isComplete(courseId, lessonId, kind);
  setComplete(courseId, lessonId, kind, next);
  return next;
}

// lessonIds: array of lesson id strings for the course, in order.
function getCourseProgress(courseId, lessonIds) {
  var data = getProgress();
  var courseData = data[courseId] || {};
  var completedLessons = 0;
  var completedProjects = 0;
  lessonIds.forEach(function (id) {
    var entry = courseData[id];
    if (entry && entry.lesson) completedLessons++;
    if (entry && entry.project) completedProjects++;
  });
  var total = lessonIds.length * 2;
  var done = completedLessons + completedProjects;
  var percent = total === 0 ? 0 : Math.round((done / total) * 100);
  return {
    completedLessons: completedLessons,
    completedProjects: completedProjects,
    totalLessons: lessonIds.length,
    percent: percent
  };
}

function updateCompleteButtonLabel(btn, kind, done) {
  if (done) {
    btn.textContent = kind === 'project' ? '✓ Project marked complete' : '✓ Lesson marked as read';
  } else {
    btn.textContent = kind === 'project' ? 'Mark project complete' : 'Mark lesson as read';
  }
  btn.classList.toggle('is-complete', done);
}

// Wires up every .btn-complete button on the page to read/write progress.
// Expects data-course, data-lesson, data-kind attributes on each button.
function initCompleteButtons() {
  var buttons = document.querySelectorAll('.btn-complete');
  buttons.forEach(function (btn) {
    var courseId = btn.getAttribute('data-course');
    var lessonId = btn.getAttribute('data-lesson');
    var kind = btn.getAttribute('data-kind');
    updateCompleteButtonLabel(btn, kind, isComplete(courseId, lessonId, kind));
    btn.addEventListener('click', function () {
      var done = toggleComplete(courseId, lessonId, kind);
      updateCompleteButtonLabel(btn, kind, done);
    });
  });
}

document.addEventListener('DOMContentLoaded', initCompleteButtons);
