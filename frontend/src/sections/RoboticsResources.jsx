
import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'

import ResourceCard from '../components/ResourceCard'
import {
  videoResources,
  otherResources,
} from '../data/roboticsResources'

import './RoboticsResources.css'

function RoboticsResources() {
  const [search, setSearch] = useState('')

  const filterResources = (resources) => {
    const query = search.trim().toLowerCase()

    if (!query) return resources

    return resources.filter((resource) => {
      const searchableText = [
        resource.title,
        resource.author,
        resource.course,
        resource.category,
        resource.description,
      ].join(' ').toLowerCase()

      return searchableText.includes(query)
    })
  }

  const filteredVideos = useMemo(
    () => filterResources(videoResources),
    [search]
  )

  const filteredOther = useMemo(
    () => filterResources(otherResources),
    [search]
  )

  const totalResults = filteredVideos.length + filteredOther.length

  return (
    <>
      {/* Study Resources */}
      <section className="robotics-resources" id="study-resources">
        <div className="robotics-section-heading">
          <div>
            <p className="section-label">01 / Learning Library</p>
            <h2>Study Resources</h2>
            <p>
              A collection of videos, lectures and learning materials
              covering the mathematical, physical and engineering
              foundations of robotics.
            </p>
          </div>

          <span className="resource-count">
            {videoResources.length} videos
          </span>
        </div>

        {/* Search */}
        <div className="resource-search">
          <label htmlFor="resource-search">
            Search the resource library
          </label>

          <div className="resource-search-input">
            <span aria-hidden="true">⌕</span>

            <input
              type="search"
              id="resource-search"
              placeholder="Search by topic, course code or keyword..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
          </div>

          <p className="resource-search-status" aria-live="polite">
            {search
              ? `${totalResults} matching resources found`
              : 'Search across all 17 learning resources.'}
          </p>
        </div>

        {/* YouTube */}
        <div className="resource-group">
          <div className="resource-group-heading">
            <p className="section-label">01.1 / Video Learning</p>
            <h3>YouTube</h3>
          </div>

          <AnimatePresence mode="wait">
            {filteredVideos.length > 0 ? (
              <motion.div
                key={`videos-${search}`}
                className="resource-grid"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {filteredVideos.map((resource, index) => (
                  <ResourceCard
                    key={resource.title}
                    resource={resource}
                    index={index}
                  />
                ))}
              </motion.div>
            ) : (
              <p className="resource-empty">
                No matching video resources.
              </p>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Additional Resources */}
      <section className="robotics-resources" id="other-resources">
        <div className="robotics-section-heading">
          <div>
            <p className="section-label">02 / Further Reading</p>
            <h2>Other Resources</h2>
            <p>
              Additional courses, textbooks, lecture notes and reference
              materials that complement my independent studies.
            </p>
          </div>

          <span className="resource-count">
            {otherResources.length} resources
          </span>
        </div>

        <div className="resource-group">
          <div className="resource-group-heading">
            <p className="section-label">02.1 / Courses and Reference Materials</p>
            <h3>Beyond YouTube</h3>
          </div>

          <AnimatePresence mode="wait">
            {filteredOther.length > 0 ? (
              <motion.div
                key={`other-${search}`}
                className="resource-grid"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {filteredOther.map((resource, index) => (
                  <ResourceCard
                    key={resource.title}
                    resource={resource}
                    index={index}
                  />
                ))}
              </motion.div>
            ) : (
              <p className="resource-empty">
                No matching additional resources.
              </p>
            )}
          </AnimatePresence>
        </div>
      </section>
    </>
  )
}

export default RoboticsResources
