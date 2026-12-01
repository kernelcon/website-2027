import { Fragment } from 'react';
import './Training.scss';

import { trainingConfig as config } from '../../content';
import { img } from '../../static/images';

interface Instructor {
  id: string;
  name: string;
  workplace?: string;
  twitter_handle?: string;
  linkedin_handle?: string;
  website?: string;
  image_name?: string;
  bio?: string;
}

interface Course {
  title: string;
  days: number;
  time: string;
  description: {
    long_form?: string;
    short_form: string;
  };
  prerequisites?: string;
  equipment?: string;
  whoshouldattend?: string;
}

interface TrainingItem {
  id: string;
  hide?: boolean;
  day?: number;
  price: string;
  instructors: Instructor[];
  course: Course;
}

const baseUrl = 'training';
const dayOneTraining = 'Monday, March 2nd';
const dayTwoTraining = 'Tuesday, March 3rd';
const trainingYear = '2027';

const createMarkup = (html: string) => ({ __html: html });

const courseDates = (item: TrainingItem) => {
  if (item.course.days > 1) return `${dayOneTraining} and ${dayTwoTraining}, ${trainingYear}`;
  return `${item.day === 2 ? dayTwoTraining : dayOneTraining}, ${trainingYear}`;
};

const initials = (name: string) =>
  name.replace(/^Dr\.\s+/, '').split(/\s+/).map((part) => part[0]).join('').slice(0, 2);

const Training = () => {
  const courses = (config as TrainingItem[]).filter((item) => !item.hide);

  const trainers: { instructor: Instructor; courses: TrainingItem[] }[] = [];
  courses.forEach((item) => {
    item.instructors.forEach((instructor) => {
      const existing = trainers.find((t) => t.instructor.id === instructor.id);
      if (existing) existing.courses.push(item);
      else trainers.push({ instructor, courses: [item] });
    });
  });
  trainers.sort((a, b) => a.instructor.name.replace(/^Dr\.\s+/, '').localeCompare(b.instructor.name.replace(/^Dr\.\s+/, '')));

  return (
    <div className="container">
      <div className='training'>
        <div className='venue-section'>
          <h3>Training</h3>
          <div>
            <br /><p>Kernelcon Training offers courses from experienced trainers on relevant topics in information security. These are hands-on, in-person courses that will help expand attendees' skill sets and knowledge. Kernelcon's goal is to provide top-notch training at an affordable price. Each training ticket includes a badge to the Kernelcon conference and snacks and lunch during training. Whether new to the field or an old blackhat, offense or defense, technical or general, or anything and everything inbetween, we hope you find something you like.</p>
            <p>Training takes place {dayOneTraining} and {dayTwoTraining}, {trainingYear}, at the Hilton Omaha, right before the conference.</p>
          </div>

          <ul className='training-index'>
            {courses.map((item) => (
              <li key={item.id}>
                <a href={`/${baseUrl}#${item.id}`}>{item.course.title}</a>
                <span className='training-index-meta'> · {item.course.days > 1 ? 'Mar 2–3' : item.day === 2 ? 'Mar 3' : 'Mar 2'} · {item.price}</span>
              </li>
            ))}
          </ul>

          {courses.map((item) => (
            <div className='training-card' key={item.id} id={item.id}>
              <a href={`/${baseUrl}#${item.id}`}>
                <div className='training-title'>
                  <span>{item.course.title}</span>
                  <span>{item.price}</span>
                </div>
              </a>
              <div className='training-notes'>
                <div className='training-notes-left'>
                  <div className='training-format'>
                    <div className='training-heading'>{item.instructors.length > 1 ? 'Instructors:' : 'Instructor:'}</div>
                    <div className='training-instructor-names'>
                      {item.instructors.map((instructor, idx) => (
                        <Fragment key={instructor.id}>
                          {idx > 0 && ', '}
                          <a className='text-highlight' href={`/${baseUrl}#trainer-${instructor.id}`}>{instructor.name}</a>
                        </Fragment>
                      ))}
                    </div>
                  </div>
                  <div className='training-format'>
                    <div className='training-heading'>Format:</div>
                    <div>{item.course.days} {item.course.days > 1 ? 'days training' : 'day training'}</div>
                  </div>
                  <div className='training-format'>
                    <div className='training-heading'>{item.course.days > 1 ? 'Dates:' : 'Date:'}</div>
                    <div>{courseDates(item)}</div>
                  </div>
                  <div className='training-format'>
                    <div className='training-heading'>{item.course.days > 1 ? 'Times:' : 'Time:'}</div>
                    <div>{item.course.days > 1 ? `${item.course.time} each day` : item.course.time}</div>
                  </div>
                </div>
                <div className='training-notes-right'>
                  <a className="cybr-btn btn-bottom" href="/register">
                    Register Now
                    <span aria-hidden className="cybr-btn__glitch">
                      Register Now
                    </span>
                  </a>
                </div>
              </div>

              <div className='training-equipment'>
                <div className='training-heading'>Description:</div>
                <div className='training-text' dangerouslySetInnerHTML={createMarkup(item.course.description.short_form)} />
                {item.course.description.long_form && (
                  <div className='training-text' dangerouslySetInnerHTML={createMarkup(item.course.description.long_form)} />
                )}
              </div>

              {item.course.prerequisites && <div className='training-prereqs'>
                <div className='training-heading'>Prerequisites:</div>
                <div className='training-text' dangerouslySetInnerHTML={createMarkup(item.course.prerequisites)} />
              </div>}
              {item.course.equipment && <div className='training-equipment'>
                <div className='training-heading'>Required Equipment:</div>
                <div className='training-text' dangerouslySetInnerHTML={createMarkup(item.course.equipment)} />
              </div>}
              {item.course.whoshouldattend && <div className='training-equipment'>
                <div className='training-heading'>Who Should Attend:</div>
                <div className='training-text' dangerouslySetInnerHTML={createMarkup(item.course.whoshouldattend)} />
              </div>}
            </div>
          ))}
        </div>

        <div className='venue-section trainers-section'>
          <h3>Trainers</h3>
          {trainers.map(({ instructor, courses: taught }) => (
            <div className='trainer-card' key={instructor.id} id={`trainer-${instructor.id}`}>
              <div className='trainer-photo'>
                {instructor.image_name
                  ? <img src={img(instructor.image_name)} alt={instructor.name} loading='lazy' />
                  : <div className='trainer-initials' aria-hidden>{initials(instructor.name)}</div>}
              </div>
              <div className='trainer-info'>
                <h4 className='trainer-name'>{instructor.name}</h4>
                {instructor.workplace && <div className='trainer-workplace'>{instructor.workplace}</div>}
                <div className='trainer-links'>
                  {instructor.twitter_handle && (
                    <a href={`https://x.com/${instructor.twitter_handle.replace(/^@/, '')}`} target='_blank' rel='noopener noreferrer'>{instructor.twitter_handle}</a>
                  )}
                  {instructor.linkedin_handle && (
                    <a href={`https://www.linkedin.com/in/${instructor.linkedin_handle}`} target='_blank' rel='noopener noreferrer'>LinkedIn</a>
                  )}
                  {instructor.website && (
                    <a href={instructor.website} target='_blank' rel='noopener noreferrer'>{instructor.website.replace(/^https?:\/\//, '')}</a>
                  )}
                </div>
                {instructor.bio && <div className='training-text trainer-bio' dangerouslySetInnerHTML={createMarkup(instructor.bio)} />}
                <div className='trainer-courses'>
                  <span className='training-heading'>Teaching: </span>
                  {taught.map((item, idx) => (
                    <Fragment key={item.id}>
                      {idx > 0 && ', '}
                      <a className='text-highlight' href={`/${baseUrl}#${item.id}`}>{item.course.title}</a>
                    </Fragment>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

          {/* Hidden until 2027 workshops are announced
          <div className='venue-section' style={{ marginTop: '60px' }}>
            <h3>Workshops</h3>
            <div>
              <br /><p>In addition to our comprehensive training courses, Kernelcon offers specialized workshops that provide unique learning opportunities. These workshops are designed to expand your skillset beyond traditional security topics and explore exciting intersections of technology and communication.</p>
            </div>
            
            <div className='training-card'
              key='ham-radio-workshop'
              id='ham-radio-workshop'>
              <a href={`/${baseUrl}#ham-radio-workshop`}>
                <div className='training-title'>
                  <span>Ham Radio Workshop</span>
                  <span>$370*</span>
                </div>
              </a>
              <div className='training-notes'>
                <div className='training-notes-left'>
                  <div className='training-format'>
                    <div className='training-heading'>Format:</div>
                    <div>1 day workshop</div>
                  </div>
                  <div className='training-format'>
                    <div className='training-heading'>Date:</div>
                    <div>Tuesday, March 3rd, 2027</div>
                  </div>
                  <div className='training-format'>
                    <div className='training-heading'>Pricing:</div>
                    <div>Ham workshop included FREE with special Kernelcon registration</div>
                  </div>
                </div>
                <div className='training-notes-right'>
                  <a
                    className="cybr-btn btn-bottom"
                    target="_blank"
                    rel="noopener noreferrer"
                    href="/register">
                    Register Now
                    <span aria-hidden className="cybr-btn__glitch">
                      Register Now
                    </span>
                  </a>
                </div>
              </div>

              <div className='training-equipment'>
                <div className='training-heading'>Description:</div>
                <div className='training-text'>
                  <p>Get ready to dive into the fascinating world of amateur radio! This hands-on Ham Radio Workshop takes place the day before Kernelcon kicks off, giving you the perfect opportunity to expand your communication skills and explore a critical technology that bridges emergency response, cybersecurity, and off-grid communication.</p>
                  <p>Whether you're interested in emergency communications, radio frequency security, or just want to learn a new skill that connects you to a global community of operators, this workshop will get you started on your ham radio journey. You'll learn the fundamentals of radio operation, licensing requirements, equipment basics, and practical communication techniques.</p>
                  <p><strong>Upon completion of this workshop, attendees will be qualified to test for their HAM radio license</strong> - opening doors to a world of communication possibilities and emergency preparedness skills that complement your security expertise.</p>
                  <p style={{ marginTop: '15px', fontStyle: 'italic' }}>*$370 covers a Kernelcon conference ticket with the Ham Radio Workshop included at no additional cost. This special registration includes overhead and operating costs for both the conference and workshop.</p>
                </div>
              </div>
            </div>
          </div>
          */}
      </div>
    </div>
  );
};

export default Training;
