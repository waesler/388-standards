
<script setup>
import { ref } from 'vue';

const showDropdown = ref({
  dashboard: false,
  uiElements: false,
  pages: false,
  apps: false,
});

const showSubDropdownState = ref({
  basicElements: false,
  advancedElements: false,
  formsTables: false,
  authentication: false,
  errors: false,
});

const toggleDropdown = (key) => {
  showDropdown.value[key] = !showDropdown.value[key];
};

const closeDropdown = (key) => {
  showDropdown.value[key] = false;
};

const showSubDropdown = (key, value) => {
  showSubDropdownState.value[key] = value;
};
const menuItems = [
  {
    label: 'Dashboard-TEST',
    style: "button1",
    icon: "",
    items: [
      {
        label: "Item 1",
        style: "button",
        href: "/dashboard/dashboard",
      },
      {
        label: "Item 2",
        style: "button",
        href: "/dashboard/dashboard",
        items: [
          {
            label: "SubItem 1",
            style: "button",
            href: "/dashboard/dashboard/sub",
          }
        ]
      }
    ]
  }
]

</script>


<template>
  <div class="min-w-screen min-h-screen bg-gray-200 px-5 pb-5 pt-20">
    <div class="py-3 px-5 bg-white rounded shadow-xl">
      <div class="-mx-1">
        <ul class="flex w-full flex-wrap items-center h-10">

          <li v-for="menuItem of menuItems" class="block relative">
            <a
              href="#"
              class="flex items-center h-10 leading-10 px-4 rounded cursor-pointer no-underline hover:no-underline transition-colors duration-100 mx-1 "
              :class="menuItem.style == 'button' ? 'bg-indigo-500 text-white' : ''"
              @click.prevent="toggleDropdown('dashboard')"
            >
              <span v-if="menuItem.icon" class="mr-3 text-xl">
                <i :class="menuItem.icon"></i>
              </span>
              <span>{{menuItem.label}}</span>
              <span class="ml-2">
                <i class="mdi mdi-chevron-down"></i>
              </span>
            </a>
            <div

              v-for="item of menuItems.items"
              v-show="showDropdown.dashboard"
              class="bg-white shadow-md rounded border border-gray-300 text-sm absolute top-auto left-0 min-w-full w-56 z-30 mt-1"
              @click.away="closeDropdown('dashboard')"
            >
              <span
                class="absolute top-0 left-0 w-3 h-3 bg-white border transform rotate-45 -mt-1 ml-6"
              ></span>
              <div class="bg-white rounded w-full relative z-10 py-1">
                <ul class="list-reset">
                  <li class="relative">
                    <a
                      href="#"
                      class="px-4 py-2 flex w-full items-start hover:bg-gray-100 no-underline hover:no-underline transition-colors duration-100 cursor-pointer"
                    >
                      <span class="flex-1">Dashboard 1</span>
                    </a>
                  </li>
                  <li class="relative">
                    <a
                      href="#"
                      class="px-4 py-2 flex w-full items-start hover:bg-gray-100 no-underline hover:no-underline transition-colors duration-100 cursor-pointer"
                    >
                      <span class="flex-1">Dashboard 2</span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </li>

          <!-- Widgets -->
          <li class="block relative">
            <a
              href="#"
              class="flex items-center h-10 leading-10 px-4 rounded cursor-pointer no-underline hover:no-underline transition-colors duration-100 mx-1 hover:bg-gray-100"
            >
              <span class="mr-3 text-xl">
                <i class="mdi mdi-widgets-outline"></i>
              </span>
              <span>Widgets</span>
            </a>
          </li>

          <!-- UI Elements -->
          <li class="block relative">
            <a
              href="#"
              class="flex items-center h-10 leading-10 px-4 rounded cursor-pointer no-underline hover:no-underline transition-colors duration-100 mx-1 hover:bg-gray-100"
              @click.prevent="toggleDropdown('uiElements')"
            >
              <span class="mr-3 text-xl">
                <i class="mdi mdi-layers-outline"></i>
              </span>
              <span>UI Elements</span>
              <span class="ml-2">
                <i class="mdi mdi-chevron-down"></i>
              </span>
            </a>
            <div
              v-show="showDropdown.uiElements"
              class="bg-white shadow-md rounded border border-gray-300 text-sm absolute top-auto left-0 min-w-full w-56 z-30 mt-1"
              @click.away="closeDropdown('uiElements')"
            >
              <span
                class="absolute top-0 left-0 w-3 h-3 bg-white border transform rotate-45 -mt-1 ml-6"
              ></span>
              <div class="bg-white rounded w-full relative z-10 py-1">
                <ul class="list-reset">
                  <li class="relative">
                    <a
                      href="#"
                      class="px-4 py-2 flex w-full items-start hover:bg-gray-100 no-underline hover:no-underline transition-colors duration-100 cursor-pointer"
                      @mouseenter="showSubDropdown('basicElements', true)"
                      @mouseleave="showSubDropdown('basicElements', false)"
                    >
                      <span class="flex-1">Basic Elements</span>
                      <span class="ml-2">
                        <i class="mdi mdi-chevron-right"></i>
                      </span>
                    </a>
                    <div
                      v-show="showSubDropdownState.basicElements"
                      class="bg-white shadow-md rounded border border-gray-300 text-sm absolute inset-l-full top-0 min-w-full w-56 z-30 mt-1"
                    >
                      <span
                        class="absolute top-0 left-0 w-3 h-3 bg-white border transform rotate-45 -ml-1 mt-2"
                      ></span>
                      <div class="bg-white rounded w-full relative z-10 py-1">
                        <ul class="list-reset">
                          <li>
                            <a
                              href="#"
                              class="px-4 py-2 flex w-full items-start hover:bg-gray-100 no-underline hover:no-underline transition-colors duration-100 cursor-pointer"
                            >
                              <span class="flex-1">Accordion</span>
                            </a>
                          </li>
                          <li>
                            <a
                              href="#"
                              class="px-4 py-2 flex w-full items-start hover:bg-gray-100 no-underline hover:no-underline transition-colors duration-100 cursor-pointer"
                            >
                              <span class="flex-1">Buttons</span>
                            </a>
                          </li>
                          <li>
                            <a
                              href="#"
                              class="px-4 py-2 flex w-full items-start hover:bg-gray-100 no-underline hover:no-underline transition-colors duration-100 cursor-pointer"
                            >
                              <span class="flex-1">Badges</span>
                            </a>
                          </li>
                          <li>
                            <a
                              href="#"
                              class="px-4 py-2 flex w-full items-start hover:bg-gray-100 no-underline hover:no-underline transition-colors duration-100 cursor-pointer"
                            >
                              <span class="flex-1">Breadcrumbs</span>
                            </a>
                          </li>
                          <li>
                            <a
                              href="#"
                              class="px-4 py-2 flex w-full items-start hover:bg-gray-100 no-underline hover:no-underline transition-colors duration-100 cursor-pointer"
                            >
                              <span class="flex-1">Dropdown</span>
                            </a>
                          </li>
                          <li>
                            <a
                              href="#"
                              class="px-4 py-2 flex w-full items-start hover:bg-gray-100 no-underline hover:no-underline transition-colors duration-100 cursor-pointer"
                            >
                              <span class="flex-1">Modals</span>
                            </a>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </li>
                  <!-- More submenus for UI Elements -->
                </ul>
              </div>
            </div>
          </li>

          <!-- Pages -->
          <li class="block relative">
            <a
              href="#"
              class="flex items-center h-10 leading-10 px-4 rounded cursor-pointer no-underline hover:no-underline transition-colors duration-100 mx-1 hover:bg-gray-100"
              @click.prevent="toggleDropdown('pages')"
            >
              <span class="mr-3 text-xl">
                <i class="mdi mdi-web"></i>
              </span>
              <span>Pages</span>
              <span class="ml-2">
                <i class="mdi mdi-chevron-down"></i>
              </span>
            </a>
            <div
              v-show="showDropdown.pages"
              class="bg-white shadow-md rounded border border-gray-300 text-sm absolute top-auto left-0 min-w-full w-56 z-30 mt-1"
              @click.away="closeDropdown('pages')"
            >
              <span
                class="absolute top-0 left-0 w-3 h-3 bg-white border transform rotate-45 -mt-1 ml-6"
              ></span>
              <div class="bg-white rounded w-full relative z-10 py-1">
                <ul class="list-reset">
                  <li class="relative">
                    <a
                      href="#"
                      class="px-4 py-2 flex w-full items-start hover:bg-gray-100 no-underline hover:no-underline transition-colors duration-100 cursor-pointer"
                    >
                      <span class="flex-1">User Profile</span>
                    </a>
                  </li>
                  <!-- More submenus for Pages -->
                </ul>
              </div>
            </div>
          </li>

          <!-- Apps -->
          <li class="block relative">
            <a
              href="#"
              class="flex items-center h-10 leading-10 px-4 rounded cursor-pointer no-underline hover:no-underline transition-colors duration-100 mx-1 hover:bg-gray-100"
              @click.prevent="toggleDropdown('apps')"
            >
              <span class="mr-3 text-xl">
                <i class="mdi mdi-apple-safari"></i>
              </span>
              <span>Apps</span>
              <span class="ml-2">
                <i class="mdi mdi-chevron-down"></i>
              </span>
            </a>
            <div
              v-show="showDropdown.apps"
              class="bg-white shadow-md rounded border border-gray-300 text-sm absolute top-auto left-0 min-w-full w-56 z-30 mt-1"
              @click.away="closeDropdown('apps')"
            >
              <span
                class="absolute top-0 left-0 w-3 h-3 bg-white border transform rotate-45 -mt-1 ml-6"
              ></span>
              <div class="bg-white rounded w-full relative z-10 py-1">
                <ul class="list-reset">
                  <li class="relative">
                    <a
                      href="#"
                      class="px-4 py-2 flex w-full items-start hover:bg-gray-100 no-underline hover:no-underline transition-colors duration-100 cursor-pointer"
                    >
                      <span class="flex-1">Calender</span>
                    </a>
                  </li>
                  <!-- More submenus for Apps -->
                </ul>
              </div>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </div>

  <!-- Buy Me a Beer -->
  <div class="flex items-end justify-end fixed bottom-0 right-0 mb-4 mr-4 z-10">
    <div>
      <a
        title="Buy me a beer"
        href="https://www.buymeacoffee.com/scottwindon"
        target="_blank"
        class="block w-16 h-16 rounded-full transition-all shadow hover:shadow-lg transform hover:scale-110 hover:rotate-12"
      >
        <img
          class="object-cover object-center w-full h-full rounded-full"
          src="https://i.pinimg.com/originals/60/fd/e8/60fde811b6be57094e0abc69d9c2622a.jpg"
        />
      </a>
    </div>
  </div>
</template>

<style>
@import url(https://cdnjs.cloudflare.com/ajax/libs/MaterialDesign-Webfont/5.3.45/css/materialdesignicons.min.css);
.inset-l-full {
  left: 100%;
}
</style>
