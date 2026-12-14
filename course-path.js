window.initCoursePath = function initCoursePath({
  chapters,
  basePath,
  name,
  entryNoun,
  detailLabel,
  entryHeading,
}) {
  const $ = (id) => document.getElementById(id);
  const searchInput = $("course-search");
  const categorySelect = $("course-category");
  const chapterList = $("course-chapters");
  const itemList = $("course-items");
  const entriesOf = (chapter) => chapter.formulas || chapter.items || [];
  const levelsOf = (chapter) => {
    const levels = entriesOf(chapter).map(
      (entry) => entry[4] || chapter.level || "Core",
    );
    return levels.length ? levels : [chapter.level || "Core"];
  };
  const levelRank = (level = "Core") => {
    const normalized = level.toLowerCase().trim();
    if (normalized === "core / extension") return 1;
    if (/\b(core|gcse|igcse)\b/.test(normalized)) return 0;
    if (/\b(as|a-level|extension)\b/.test(normalized)) return 2;
    return 1;
  };
  const orderedChapters = chapters
    .map((chapter, index) => {
      const rank = Math.min(...levelsOf(chapter).map(levelRank));
      return { chapter, index, rank };
    })
    .sort((left, right) => left.rank - right.rank || left.index - right.index)
    .map(({ chapter }) => chapter);
  const courseLevelOptions = [
    { value: "all", label: "All topics" },
    { value: "core", label: "Core / IGCSE" },
    { value: "advanced", label: "AS / A-level+" },
  ];
  let selectedCourseLevel = "all";
  const courseLevelButtons = [];
  const levelControl = document.createElement("section");
  levelControl.className = "course-level-control";
  levelControl.setAttribute("aria-labelledby", "course-level-heading");

  const levelCopy = document.createElement("div");
  levelCopy.className = "course-level-copy";
  const levelHeading = document.createElement("h2");
  levelHeading.id = "course-level-heading";
  levelHeading.textContent = "CHOOSE YOUR COURSE LEVEL";
  const levelDescription = document.createElement("p");
  levelDescription.textContent = "Filter chapters to match your course.";
  const levelHint = document.createElement("p");
  levelHint.className = "course-level-hint";
  levelHint.textContent = "Advanced includes AS/A-level and extension topics.";
  levelCopy.append(levelHeading, levelDescription, levelHint);

  const levelGroup = document.createElement("div");
  levelGroup.className = "course-level-segments";
  levelGroup.setAttribute("role", "group");
  levelGroup.setAttribute("aria-label", "Filter topics by course level");
  for (const option of courseLevelOptions) {
    const button = document.createElement("button");
    button.className = "course-level-option";
    button.type = "button";
    button.dataset.courseLevel = option.value;
    button.setAttribute("aria-pressed", String(option.value === "all"));
    button.textContent = option.label;
    button.addEventListener("click", () => {
      selectedCourseLevel = option.value;
      courseLevelButtons.forEach((levelButton) => {
        levelButton.setAttribute(
          "aria-pressed",
          String(levelButton === button),
        );
      });
      render();
    });
    courseLevelButtons.push(button);
    levelGroup.append(button);
  }
  levelControl.append(levelCopy, levelGroup);
  const heroCopy = document.querySelector(".course-hero-copy");
  heroCopy.insertBefore(levelControl, heroCopy.querySelector(".course-scope-note"));
  let activeChapterId = "";

  if (!chapters.length) throw new Error(`${name} course path has no chapters.`);

  const categories = [...new Set(chapters.map((chapter) => chapter.category))];
  for (const category of categories) {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    categorySelect.append(option);
  }

  const totalEntries = chapters.reduce(
    (total, chapter) => total + entriesOf(chapter).length,
    0,
  );
  $("course-stat-chapters").textContent = String(chapters.length).padStart(2, "0");
  $("course-stat-entries").textContent = totalEntries;
  $("course-items-heading").textContent = entryHeading;

  function getMatchingChapters() {
    const query = searchInput.value.trim().toLowerCase();
    const category = categorySelect.value;
    return orderedChapters.filter((chapter) => {
      if (selectedCourseLevel !== "all") {
        const levelMatches = levelsOf(chapter).some((level) => {
          const normalized = level.toLowerCase();
          return selectedCourseLevel === "core"
            ? /\b(core|gcse|igcse)\b/.test(normalized)
            : /\b(as|a-level|extension)\b/.test(normalized);
        });
        if (!levelMatches) return false;
      }
      if (category !== "all" && chapter.category !== category) return false;
      if (!query) return true;
      const searchable = [
        chapter.title,
        chapter.category,
        chapter.summary,
        ...entriesOf(chapter).flat(),
      ]
        .join(" ")
        .toLowerCase();
      return searchable.includes(query);
    });
  }

  function renderEntry(entry, chapterLevel = "Core") {
    const [title, expressionText, details, note = "", level = chapterLevel] = entry;
    const card = document.createElement("article");
    card.className = "course-item-card";

    const heading = document.createElement("div");
    heading.className = "course-item-heading";
    const titleElement = document.createElement("h3");
    titleElement.textContent = title;
    const badge = document.createElement("span");
    badge.className = "course-level";
    badge.textContent = level;
    heading.append(titleElement, badge);

    const expression = document.createElement("code");
    expression.className = "course-expression";
    expression.textContent = expressionText;
    const definition = document.createElement("p");
    definition.className = "course-details";
    const label = document.createElement("strong");
    label.textContent = `${detailLabel}: `;
    definition.append(label, document.createTextNode(details));
    card.append(heading, expression, definition);

    if (note) {
      const detail = document.createElement("p");
      detail.className = "course-item-note";
      detail.textContent = note;
      card.append(detail);
    }
    return card;
  }

  function render() {
    const matches = getMatchingChapters();
    if (
      matches.length &&
      !matches.some((chapter) => chapter.id === activeChapterId)
    ) {
      activeChapterId = matches[0].id;
      history.replaceState(null, "", `${basePath}/${activeChapterId}`);
    }
    const matchCount = matches.reduce(
      (total, chapter) => total + entriesOf(chapter).length,
      0,
    );
    $("course-count").textContent =
      `${matches.length} chapters · ${matchCount} ${entryNoun}`;
    chapterList.replaceChildren();

    matches.forEach((chapter) => {
      const button = document.createElement("button");
      button.className = "course-chapter-link";
      button.type = "button";
      button.setAttribute("aria-current", String(chapter.id === activeChapterId));
      const number = document.createElement("span");
      number.className = "course-chapter-link-number";
      number.textContent = String(orderedChapters.indexOf(chapter) + 1).padStart(2, "0");
      const title = document.createElement("span");
      title.textContent = chapter.title;
      button.append(number, title);
      button.addEventListener("click", () => selectChapter(chapter.id, true));
      chapterList.append(button);
    });

    const empty = $("course-empty");
    const chapterView = $("course-chapter-view");
    if (!matches.length) {
      empty.hidden = false;
      chapterView.hidden = true;
      return;
    }
    empty.hidden = true;
    chapterView.hidden = false;

    const chapter = matches.find((item) => item.id === activeChapterId);
    const matchIndex = matches.indexOf(chapter);
    const query = searchInput.value.trim().toLowerCase();
    const allEntries = entriesOf(chapter);
    const entryMatches = allEntries.filter((entry) =>
      entry.join(" ").toLowerCase().includes(query),
    );
    const visibleEntries = query && entryMatches.length ? entryMatches : allEntries;

    $("course-category-label").textContent = chapter.category;
    $("course-number").textContent =
      `CHAPTER ${String(orderedChapters.indexOf(chapter) + 1).padStart(2, "0")}`;
    $("course-title").textContent = chapter.title;
    $("course-summary").textContent = chapter.summary;
    $("course-position").textContent = `${matchIndex + 1} of ${matches.length}`;
    $("course-previous").disabled = matchIndex === 0;
    $("course-next").disabled = matchIndex === matches.length - 1;
    $("course-previous").onclick = () =>
      selectChapter(matches[matchIndex - 1].id, true);
    $("course-next").onclick = () =>
      selectChapter(matches[matchIndex + 1].id, true);
    itemList.replaceChildren(
      ...visibleEntries.map((entry) => renderEntry(entry, chapter.level)),
    );
    document.title = `${chapter.title} · ${name} Path | Math Lab`;
  }

  function selectChapter(id, updateLocation = false) {
    activeChapterId = id;
    render();
    if (updateLocation && location.pathname !== `${basePath}/${id}`) {
      history.pushState(null, "", `${basePath}/${id}`);
    }
  }

  function selectChapterFromPath() {
    const currentPath = location.pathname.replace(/\/+$/, "");
    const pathId = currentPath.startsWith(`${basePath}/`)
      ? decodeURIComponent(currentPath.slice(basePath.length + 1))
      : "";
    if (orderedChapters.some((chapter) => chapter.id === pathId)) {
      selectChapter(pathId);
      return;
    }
    if (currentPath !== basePath) history.replaceState(null, "", basePath);
    selectChapter(orderedChapters[0].id);
  }

  searchInput.addEventListener("input", render);
  categorySelect.addEventListener("change", render);
  window.addEventListener("popstate", selectChapterFromPath);
  selectChapterFromPath();
};
